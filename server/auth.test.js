const express = require("express");
const request = require("supertest");
const bcrypt = require("bcryptjs");

// Mock the database before importing auth.js
jest.mock("./db", () => ({
  query: jest.fn(),
}));

// Prevent Google OAuth from running during unit tests
jest.mock("passport-google-oauth20", () => ({
  Strategy: class MockGoogleStrategy {
    constructor(options, verify) {
      this.name = "google";
      this._verify = verify;
    }
  },
}));

const db = require("./db");
const setupAuth = require("./auth");

function createTestApp() {
  const app = express();

  app.use(express.json());
  setupAuth(app);

  return app;
}

describe("Authentication Module - /api/signup", () => {
  let app;

  beforeEach(() => {
    jest.clearAllMocks();
    app = createTestApp();
  });

  test("AUTH-01 rejects missing required fields", async () => {
    const response = await request(app)
      .post("/api/signup")
      .send({
        firstName: "Jimmy",
        lastName: "Smith",
        email: "",
        username: "",
        password: "",
      });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe(
      "Email, username, and password are required"
    );
    expect(db.query).not.toHaveBeenCalled();
  });

  test("AUTH-02 rejects usernames longer than 15 characters", async () => {
    const response = await request(app)
      .post("/api/signup")
      .send({
        firstName: "Jimmy",
        lastName: "Smith",
        email: "jimmy@example.com",
        username: "thisusernameistoolong",
        password: "Password123",
      });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe(
      "Username must be 15 characters or fewer"
    );
    expect(db.query).not.toHaveBeenCalled();
  });

  test("AUTH-03 rejects passwords shorter than 8 characters", async () => {
    const response = await request(app)
      .post("/api/signup")
      .send({
        firstName: "Jimmy",
        lastName: "Smith",
        email: "jimmy@example.com",
        username: "jimmy123",
        password: "short",
      });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe(
      "Password must be at least 8 characters"
    );
    expect(db.query).not.toHaveBeenCalled();
  });

  test("AUTH-04 rejects an email that already exists", async () => {
    db.query.mockResolvedValueOnce([
      [
        {
          email: "jimmy@example.com",
          username: "differentuser",
        },
      ],
      [],
    ]);

    const response = await request(app)
      .post("/api/signup")
      .send({
        firstName: "Jimmy",
        lastName: "Smith",
        email: "Jimmy@EXAMPLE.COM",
        username: "jimmy123",
        password: "Password123",
      });

    expect(response.status).toBe(409);
    expect(response.body.error).toContain(
      "account with this email already exists"
    );
  });

  test("AUTH-05 rejects a username that already exists", async () => {
    db.query.mockResolvedValueOnce([
      [
        {
          email: "other@example.com",
          username: "jimmy123",
        },
      ],
      [],
    ]);

    const response = await request(app)
      .post("/api/signup")
      .send({
        firstName: "Jimmy",
        lastName: "Smith",
        email: "jimmy@example.com",
        username: "jimmy123",
        password: "Password123",
      });

    expect(response.status).toBe(409);
    expect(response.body.error).toBe("That username is taken");
  });

  test("AUTH-06 creates a new user with valid information", async () => {
    db.query
      .mockResolvedValueOnce([[], []]) // Check for existing user
      .mockResolvedValueOnce([{ insertId: 25 }, []]); // Insert new user

    const response = await request(app)
      .post("/api/signup")
      .send({
        firstName: "Jimmy",
        lastName: "Smith",
        email: "JIMMY@EXAMPLE.COM",
        username: "jimmy123",
        password: "Password123",
      });

    expect(response.status).toBe(201);

    expect(response.body).toEqual({
      id: 25,
      email: "jimmy@example.com",
      display_name: "Jimmy Smith",
    });

    expect(db.query).toHaveBeenCalledTimes(2);

    const insertCall = db.query.mock.calls[1];
    const insertValues = insertCall[1];

    expect(insertValues[0]).toBe("jimmy@example.com");
    expect(insertValues[1]).toBe("jimmy123");
    expect(insertValues[3]).toBe("Jimmy Smith");

    // Verify that the password was not stored as plain text
    const storedPasswordHash = insertValues[2];

    expect(storedPasswordHash).not.toBe("Password123");
    await expect(
      bcrypt.compare("Password123", storedPasswordHash)
    ).resolves.toBe(true);
  });
});