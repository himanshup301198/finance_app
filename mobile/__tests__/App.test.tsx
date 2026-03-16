import React from 'react';
import { render } from '@testing-library/react-native';
import App from '../App';

jest.mock('../src/services/api', () => ({
  getExpenses: jest.fn().mockResolvedValue([]),
  addExpense: jest.fn(),
  deleteExpense: jest.fn(),
}));

describe('App', () => {
  it('renders header correctly', () => {
    const { getByText } = render(<App />);
    expect(getByText('💰 AI Expense Tracker')).toBeTruthy();
  });

  it('shows empty state when no expenses', () => {
    const { getByText } = render(<App />);
    expect(getByText('No expenses yet')).toBeTruthy();
  });
});
