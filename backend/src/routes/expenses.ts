import { Router, Request, Response } from 'express';
import { parseExpense } from '../services/aiService';
import { createExpense, getAllExpenses, deleteExpense, getExpenseById } from '../database/db';

const router = Router();

// POST /api/expenses — add a new expense via natural language
router.post('/', async (req: Request, res: Response) => {
  try {
    const { input } = req.body as { input?: string };

    if (!input || typeof input !== 'string' || !input.trim()) {
      return res.status(400).json({ success: false, error: 'Field "input" is required.' });
    }

    const parsed = await parseExpense(input.trim());

    if (!parsed) {
      return res.status(400).json({
        success: false,
        error: 'Could not parse expense. Please include an amount.',
      });
    }

    const expense = createExpense({ ...parsed, original_input: input.trim() });

    return res.status(201).json({ success: true, expense });
  } catch (err: any) {
    console.error('POST /api/expenses error:', err);
    return res.status(500).json({ success: false, error: err.message || 'Internal server error' });
  }
});

// GET /api/expenses — list all expenses newest-first
router.get('/', (_req: Request, res: Response) => {
  try {
    const expenses = getAllExpenses();
    return res.json({ success: true, expenses });
  } catch (err: any) {
    console.error('GET /api/expenses error:', err);
    return res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

// DELETE /api/expenses/:id — delete a single expense
router.delete('/:id', (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) return res.status(400).json({ success: false, error: 'Invalid ID' });

    const exists = getExpenseById(id);
    if (!exists) return res.status(404).json({ success: false, error: 'Expense not found' });

    deleteExpense(id);
    return res.json({ success: true, message: 'Expense deleted successfully' });
  } catch (err: any) {
    console.error('DELETE /api/expenses error:', err);
    return res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

export default router;
