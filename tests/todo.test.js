const request = require('supertest');
const { app, server } = require('../server');

afterAll(() => server.close());

describe('GET /api/todos', () => {
  test('returns a list of todos', async () => {
    const res = await request(app).get('/api/todos');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });
});

describe('POST /api/todos', () => {
  test('creates a new todo', async () => {
    const res = await request(app)
      .post('/api/todos')
      .send({ task: 'Test task from Jest' });
    expect(res.statusCode).toBe(201);
    expect(res.body.task).toBe('Test task from Jest');
    expect(res.body.done).toBe(false);
  });

  test('rejects empty task', async () => {
    const res = await request(app)
      .post('/api/todos')
      .send({ task: '' });
    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBeDefined();
  });
});

describe('DELETE /api/todos/:id', () => {
  test('deletes an existing todo', async () => {
    const res = await request(app).delete('/api/todos/1');
    expect(res.statusCode).toBe(200);
  });

  test('returns 404 for missing todo', async () => {
    const res = await request(app).delete('/api/todos/9999');
    expect(res.statusCode).toBe(404);
  });
});

describe('GET /health', () => {
  test('returns ok status', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});