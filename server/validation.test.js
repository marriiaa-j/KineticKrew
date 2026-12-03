/**
 * @file validation.test.js
 * @author Citlalli Martinez
 * @description Independent path tests for checkOne and checkList in index.js.
 * Each function has 3 conditions, so V(G) = 3 + 1 = 4 independent paths.
 */

const { checkOne, checkList, LEVELS, PREFERENCES } = require("./index");

// checkOne: V(G) = 4
test("checkOne path 1: null is allowed", () => {
  expect(checkOne(null, LEVELS, "fitness_level")).toBe(null);
});

test("checkOne path 2: empty string is allowed", () => {
  expect(checkOne("", LEVELS, "fitness_level")).toBe(null);
});

test("checkOne path 3: allowed value passes", () => {
  expect(checkOne("Beginner", LEVELS, "fitness_level")).toBe(null);
});

test("checkOne path 4: unknown value returns an error", () => {
  expect(checkOne("Expert", LEVELS, "fitness_level")).toContain("fitness_level must be one of");
});

// checkList: V(G) = 4
test("checkList path 1: null is allowed", () => {
  expect(checkList(null, PREFERENCES, "workout_preferences")).toBe(null);
});

test("checkList path 2: a single string (not a list) returns an error", () => {
  expect(checkList("Cardio", PREFERENCES, "workout_preferences")).toContain("must be a list of");
});

test("checkList path 3: a list with an invalid item returns an error", () => {
  expect(checkList(["Cardio", "Swimming"], PREFERENCES, "workout_preferences")).toContain("must be a list of");
});

test("checkList path 4: a list of valid items passes", () => {
  expect(checkList(["Cardio", "Yoga"], PREFERENCES, "workout_preferences")).toBe(null);
});