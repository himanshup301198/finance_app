export interface Expense {
  id: number;
  amount: number;
  currency: string;
  category: string;
  description: string;
  merchant: string | null;
  original_input: string;
  created_at: string;
}

export interface AddExpenseResponse {
  success: boolean;
  expense: Expense;
}

export interface GetExpensesResponse {
  success: boolean;
  expenses: Expense[];
}

export interface ErrorResponse {
  success: false;
  error: string;
}

export type Category =
  | 'Food & Dining'
  | 'Transport'
  | 'Shopping'
  | 'Entertainment'
  | 'Bills & Utilities'
  | 'Health'
  | 'Travel'
  | 'Other';

export interface DeleteExpenseResponse {
  success: boolean;
  message: string;
}
