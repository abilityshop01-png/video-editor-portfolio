import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the portfolio hero', () => {
  render(<App />);
  expect(screen.getByText(/video editor & visual storyteller/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /view selected work/i })).toBeInTheDocument();
});
