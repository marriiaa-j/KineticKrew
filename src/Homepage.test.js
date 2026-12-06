
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';
import Homepage from './Homepage';

describe('Homepage Unit Testing', () => {

  function renderHomepage() {
    render(
      <MemoryRouter>
        <Homepage />
      </MemoryRouter>
    );
  }

  test('displays the homepage welcome message', () => {
    renderHomepage();

    expect(
      screen.getByRole('heading', {
        name: /Welcome Back/i
      })
    ).toBeInTheDocument();
  });

  test('sidebar opens and closes', () => {
    renderHomepage();

    const sidebar = document.querySelector('.homepage-sidebar');
    const menuButton = screen.getByRole('button', {
      name: /Toggle sidebar/i
    });

    expect(sidebar).toHaveClass('open');

    fireEvent.click(menuButton);
    expect(sidebar).toHaveClass('closed');

    fireEvent.click(menuButton);
    expect(sidebar).toHaveClass('open');
  });

  test('profile dropdown opens and closes', () => {
    renderHomepage();

    const profileButton = screen.getByRole('button', {
      name: /Open profile menu/i
    });

    expect(screen.queryByText('My Profile')).not.toBeInTheDocument();

    fireEvent.click(profileButton);
    expect(screen.getByText('My Profile')).toBeInTheDocument();

    fireEvent.click(profileButton);
    expect(screen.queryByText('My Profile')).not.toBeInTheDocument();
  });

  test('search displays the workout search message', () => {
    renderHomepage();

    const searchInput = screen.getByRole('textbox', {
      name: /Search workouts/i
    });

    fireEvent.change(searchInput, {
      target: { value: 'Yoga' }
    });

    fireEvent.click(screen.getByRole('button', {
      name: 'Search'
    }));

    expect(
      screen.getByText('Searching for: Yoga')
    ).toBeInTheDocument();
  });

  test('empty search does not display a message', () => {
    renderHomepage();

    fireEvent.click(screen.getByRole('button', {
      name: 'Search'
    }));

    expect(
      screen.queryByText(/Searching for:/i)
    ).not.toBeInTheDocument();
  });

  test('search removes extra spaces', () => {
    renderHomepage();

    fireEvent.change(screen.getByRole('textbox', {
      name: /Search workouts/i
    }), {
      target: { value: '  Cardio  ' }
    });

    fireEvent.click(screen.getByRole('button', {
      name: 'Search'
    }));

    expect(
      screen.getByText('Searching for: Cardio')
    ).toBeInTheDocument();
  });

});
