
import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';
import LandingPage from './LandingPage';

describe('LandingPage Unit Testing', () => {

  test('displays the landing page heading', () => {
    render(
      <MemoryRouter>
        <LandingPage />
      </MemoryRouter>
    );

    expect(
        screen.getByRole('heading', {
        level: 1,
        name: /Your Fitness Journey Starts Here/i
     })
    ).toBeInTheDocument();
  });

  test('Sign In button directs to sign-in page', () => {
    render(
      <MemoryRouter>
        <LandingPage />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('link', { name: /Sign In/i })
    ).toHaveAttribute('href', '/SignIn');
  });

  test('Sign Up button directs to signup page', () => {
    render(
      <MemoryRouter>
        <LandingPage />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('link', { name: /Sign Up/i })
    ).toHaveAttribute('href', '/signup');
  });

  test('Get Started button directs to signup page', () => {
    render(
      <MemoryRouter>
        <LandingPage />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('link', { name: /Get Started/i })
    ).toHaveAttribute('href', '/signup');
  });

});
