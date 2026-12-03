import { render, screen, fireEvent } from '@testing-library/react';
import {
  MemoryRouter,
  Routes,
  Route
} from 'react-router-dom';
import Questionnaire from './Questionnaire';

test('renders the questionnaire page', () => {
  render(
    <MemoryRouter>
      <Questionnaire />
    </MemoryRouter>
  );

  expect(
    screen.getByRole('heading', { name: 'Profile Questionnaire' })
  ).toBeInTheDocument();

  expect(
    screen.getByRole('heading', { name: 'What is your sex?' })
  ).toBeInTheDocument();
});

test('shows an error when required answers are missing', () => {
  render(
    <MemoryRouter>
      <Questionnaire />
    </MemoryRouter>
  );

  fireEvent.click(screen.getByRole('button', { name: 'Next' }));

  expect(
    screen.getByText('Please answer all questions before continuing.')
  ).toBeInTheDocument();
});

test('shows an error for an invalid age', () => {
  render(
    <MemoryRouter>
      <Questionnaire />
    </MemoryRouter>
  );

  const ageInput = document.querySelector('.age-input');

  fireEvent.change(ageInput, {
    target: { value: '12' }
  });

  expect(
    screen.getByText('You must be 13 or older to use this app.')
  ).toBeInTheDocument();
});

test('navigates to fitness questions with valid answers', () => {
  render(
    <MemoryRouter initialEntries={['/questionnaire']}>
      <Routes>
        <Route path="/questionnaire" element={<Questionnaire />} />
        <Route
          path="/fitnessquestions"
          element={<h1>Fitness Questions Page</h1>}
        />
      </Routes>
    </MemoryRouter>
  );

  fireEvent.click(screen.getByRole('button', { name: 'Female' }));

  fireEvent.change(document.querySelector('.age-input'), {
    target: { value: '25' }
  });

  fireEvent.change(document.querySelectorAll('.height-input')[0], {
    target: { value: '5' }
  });

  fireEvent.change(document.querySelectorAll('.height-input')[1], {
    target: { value: '6' }
  });

  fireEvent.change(document.querySelector('.weight-input'), {
    target: { value: '150' }
  });

  fireEvent.click(screen.getByRole('button', { name: 'Next' }));

  expect(
    screen.getByRole('heading', { name: 'Fitness Questions Page' })
  ).toBeInTheDocument();
});
