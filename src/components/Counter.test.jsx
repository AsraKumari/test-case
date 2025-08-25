// src/components/Counter.test.js

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Counter from './Counter.jsx'; // Changed from './Counter'

// NOTE: We don't need to import describe, test, or expect because
// the `globals: true` setting in our config file makes them
// available in all test files automatically.

describe('Counter Component', () => {
  test('renders the component with its initial state', () => {
    render(<Counter />);
    expect(screen.getByText('Counter Component')).toBeInTheDocument();
    expect(screen.getByTestId('count-display')).toHaveTextContent('0');
    expect(screen.getByRole('button', { name: /increment/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /decrement/i })).toBeInTheDocument();
  });

  test('increments the count when the increment button is clicked', () => {
    render(<Counter />);
    const incrementButton = screen.getByRole('button', { name: /increment/i });
    fireEvent.click(incrementButton);
    expect(screen.getByTestId('count-display')).toHaveTextContent('1');
  });

  test('decrements the count when the decrement button is clicked', () => {
    render(<Counter />);
    const decrementButton = screen.getByRole('button', { name: /decrement/i });
    fireEvent.click(decrementButton);
    expect(screen.getByTestId('count-display')).toHaveTextContent('-1');
  });
});