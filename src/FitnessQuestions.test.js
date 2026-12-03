import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import {
  MemoryRouter,
  Routes,
  Route
} from 'react-router-dom';
import FitnessQuestions from './FitnessQuestions';

function renderFitnessQuestions() {
  return render(
    <MemoryRouter initialEntries={['/fitnessquestions']}>
      <Routes>
        <Route
          path="/fitnessquestions"
          element={<FitnessQuestions />}
        />
        <Route
          path="/homepage"
          element={<h1>Homepage</h1>}
        />
        <Route
          path="/questionnaire"
          element={<h1>Questionnaire</h1>}
        />
      </Routes>
    </MemoryRouter>
  );
}

afterEach(() => {
  jest.restoreAllMocks();
});

test('renders the fitness questions page', () => {
  renderFitnessQuestions();

  expect(
    screen.getByRole('heading', {
      name: 'Fitness Questionnaire'
    })
  ).toBeInTheDocument();

  expect(
    screen.getByRole('button', { name: 'Beginner' })
  ).toBeInTheDocument();

  expect(
    screen.getByRole('button', { name: 'Submit' })
  ).toBeInTheDocument();
});

test('allows the user to select fitness answers', () => {
  renderFitnessQuestions();

  const beginnerButton = screen.getByRole('button', {
    name: 'Beginner'
  });

  fireEvent.click(beginnerButton);

  expect(beginnerButton).toHaveClass('selected');

  const muscleButton = screen.getByRole('button', {
    name: 'Build Muscle'
  });

  fireEvent.click(muscleButton);

  expect(muscleButton).toHaveClass('selected');
});

test('prevents selecting more than three barriers', () => {
  renderFitnessQuestions();

  fireEvent.click(screen.getByRole('button', { name: 'Motivation' }));
  fireEvent.click(screen.getByRole('button', { name: 'Money' }));
  fireEvent.click(screen.getByRole('button', { name: 'Time' }));
  fireEvent.click(screen.getByRole('button', { name: 'Distance' }));

  expect(
    screen.getByText('You can only choose up to 3 barriers.')
  ).toBeInTheDocument();
});

test('submits answers and navigates to the homepage', async () => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => ({})
  });

  renderFitnessQuestions();

  fireEvent.click(screen.getByRole('button', { name: 'Beginner' }));
  fireEvent.click(screen.getByRole('button', { name: 'Build Muscle' }));
  fireEvent.click(screen.getByRole('button', { name: '3–4 days' }));
  fireEvent.click(screen.getByRole('button', { name: 'Cardio Workouts' }));
  fireEvent.click(screen.getByRole('button', { name: 'Motivation' }));
  fireEvent.click(screen.getByRole('button', { name: 'Submit' }));

  await waitFor(() => {
    expect(global.fetch).toHaveBeenCalledWith(
      'http://localhost:4000/api/questionnaire',
      expect.objectContaining({
        method: 'POST'
      })
    );
  });

  await waitFor(() => {
  expect(
    screen.getByRole('heading', { name: 'Homepage' })
  ).toBeInTheDocument();
});
});
