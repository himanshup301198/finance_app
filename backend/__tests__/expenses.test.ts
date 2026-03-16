import request from 'supertest';
import app from '../src/index';

describe('GET /health', () => {
  it('returns 200 ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});

describe('GET /api/expenses', () => {
  it('returns success with array', async () => {
    const res = await request(app).get('/api/expenses');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.expenses)).toBe(true);
  });
});

describe('POST /api/expenses', () => {
  it('returns 400 when input is missing', async () => {
    const res = await request(app).post('/api/expenses').send({});
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('returns 400 for unparseable input', async () => {
    const res = await request(app)
      .post('/api/expenses')
      .send({ input: 'asdfghjkl' });
    expect(res.status).toBe(400);
  });
});

describe('DELETE /api/expenses/:id', () => {
  it('returns 404 for non-existent id', async () => {
    const res = await request(app).delete('/api/expenses/99999');
    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
  });
});
