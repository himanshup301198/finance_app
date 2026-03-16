import type {
  Expense,
  AddExpenseResponse,
  GetExpensesResponse,
  DeleteExpenseResponse,
} from '../types';

const BASE_URL =
  (typeof process !== 'undefined' && process.env?.EXPO_PUBLIC_API_URL) ||
  'http://localhost:3000';

const TIMEOUT_MS = 10_000;

async function fetchWithTimeout(
  url: string,
  options: RequestInit = {}
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } catch (err: any) {
    if (err.name === 'AbortError') {
      throw new Error('Request timed out. Check your network connection.');
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

async function handleResponse<T>(res: Response): Promise<T> {
  let json: any;
  try {
    json = await res.json();
  } catch {
    throw new Error(`Server error (${res.status})`);
  }
  if (!res.ok || !json.success) {
    throw new Error(json.error ?? `Request failed (${res.status})`);
  }
  return json as T;
}

export async function addExpense(input: string): Promise<Expense> {
  const res = await fetchWithTimeout(`${BASE_URL}/api/expenses`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ input }),
  });
  const data = await handleResponse<AddExpenseResponse>(res);
  return data.expense;
}

export async function getExpenses(): Promise<Expense[]> {
  const res = await fetchWithTimeout(`${BASE_URL}/api/expenses`);
  const data = await handleResponse<GetExpensesResponse>(res);
  return data.expenses;
}

export async function deleteExpense(id: number): Promise<void> {
  const res = await fetchWithTimeout(`${BASE_URL}/api/expenses/${id}`, {
    method: 'DELETE',
  });
  await handleResponse<DeleteExpenseResponse>(res);
}
