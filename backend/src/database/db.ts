import Database from 'better-sqlite3';
import path from 'path';

const DB_PATH = path.join(__dirname, '../../data/expenses.db');

let db: Database.Database;

export function getDB(): Database.Database {
  if (!db) {
    db = new Database(DB_PATH);
    db.pragma('journal_mode = WAL');
  }
  return db;
}

export function initDB(): void {
  const database = getDB();
  database.exec(`
    CREATE TABLE IF NOT EXISTS expenses (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      amount      DECIMAL(10,2) NOT NULL,
      currency    VARCHAR(3)    NOT NULL DEFAULT 'INR',
      category    VARCHAR(50)   NOT NULL,
      description TEXT          NOT NULL,
      merchant    VARCHAR(100),
      original_input TEXT       NOT NULL,
      created_at  TIMESTAMP     DEFAULT (datetime('now'))
    )
  `);
  console.log('Database initialised');
}

// ── Types ────────────────────────────────────────────────────────────────────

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

export interface ExpenseInput {
  amount: number;
  currency: string;
  category: string;
  description: string;
  merchant: string | null;
  original_input: string;
}

// ── CRUD ──────────────────────────────────────────────────────────────────────

export function createExpense(input: ExpenseInput): Expense {
  const db = getDB();
  const stmt = db.prepare(`
    INSERT INTO expenses (amount, currency, category, description, merchant, original_input)
    VALUES (@amount, @currency, @category, @description, @merchant, @original_input)
  `);
  const result = stmt.run(input);
  return getExpenseById(result.lastInsertRowid as number)!;
}

export function getExpenseById(id: number): Expense | undefined {
  return getDB()
    .prepare('SELECT * FROM expenses WHERE id = ?')
    .get(id) as Expense | undefined;
}

export function getAllExpenses(): Expense[] {
  return getDB()
    .prepare('SELECT * FROM expenses ORDER BY id DESC')
    .all() as Expense[];
}

export function deleteExpense(id: number): boolean {
  const result = getDB()
    .prepare('DELETE FROM expenses WHERE id = ?')
    .run(id);
  return result.changes > 0;
}
