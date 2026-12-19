const request = require('supertest');
const { app, pool, initDb } = require('../app');

beforeAll(async () => {
  await initDb();
});

beforeEach(async () => {
  await pool.query('TRUNCATE TABLE todos RESTART IDENTITY');
});

afterAll(async () => {
  await pool.end();
});

describe('Todos API (Unit & DB Integration)', () => {
  test('POST /api/todos - rejects empty title (Unit validation)', async () => {
    const res = await request(app).post('/api/todos').send({ title: '   ' });
    expect(res.statusCode).toBe(400);
  });

  test('POST & GET /api/todos - persists and retrieves from Postgres (Integration)', async () => {
    const createRes = await request(app).post('/api/todos').send({ title: 'Ship Helm Chart' });
    expect(createRes.statusCode).toBe(201);
    expect(createRes.body.title).toBe('Ship Helm Chart');

    const getRes = await request(app).get('/api/todos');
    expect(getRes.statusCode).toBe(200);
    expect(getRes.body).toHaveLength(1);
    expect(getRes.body[0].title).toBe('Ship Helm Chart');
  });

  test('DELETE /api/todos/:id - removes todo from Postgres', async () => {
    const { body } = await request(app).post('/api/todos').send({ title: 'Temp task' });
    const delRes = await request(app).delete(`/api/todos/${body.id}`);
    expect(delRes.statusCode).toBe(204);

    const getRes = await request(app).get('/api/todos');
    expect(getRes.body).toHaveLength(0);
  });
});
