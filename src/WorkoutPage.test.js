import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import WorkoutPage from './WorkoutPage';

test('renders the workout page', () => {
  render(
    <BrowserRouter>
      <WorkoutPage />
    </BrowserRouter>
  );

  expect(
    screen.getByRole('heading', { name: 'Workouts' })
  ).toBeInTheDocument();

  expect(
    screen.getByRole('heading', { name: 'Explore by Body Focus' })
  ).toBeInTheDocument();
});

test('filters body focus workouts when Cardio is clicked', () => {
  render(
    <BrowserRouter>
      <WorkoutPage />
    </BrowserRouter>
  );

  fireEvent.click(
    screen.getByRole('button', { name: 'Cardio' })
  );

  expect(
    screen.getByRole('heading', { name: 'Cardio' })
  ).toBeInTheDocument();

  expect(
    screen.queryByRole('heading', { name: 'Upper Body' })
  ).not.toBeInTheDocument();
});