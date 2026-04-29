const test = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const app = require('../app');
const pool = require('../db');

test.after(async () => {
  await pool.end();
});

test('GET /api/health', async () => {
  const res = await request(app).get('/api/health');
  assert.equal(res.status, 200);
  assert.equal(res.body.status, 'ok');
});

test('GET /api/products supports sort/order', async () => {
  const res = await request(app).get('/api/products?sort=price&order=asc&limit=3');
  assert.equal(res.status, 200);
  assert.equal(Array.isArray(res.body.items), true);
  assert.ok(res.body.items.length >= 1);
  const prices = res.body.items.map((p) => p.price);
  const sorted = [...prices].sort((a, b) => a - b);
  assert.deepEqual(prices, sorted);
});

test('POST /api/compare validates body', async () => {
  const bad = await request(app).post('/api/compare').send({ productIds: [101] });
  assert.equal(bad.status, 400);
  assert.equal(bad.body.code, 'INVALID_INPUT');

  const ok = await request(app)
    .post('/api/compare')
    .send({ productIds: [101, 205, 309], weights: { price: 0.3, safety: 0.4, usability: 0.3 } });

  assert.equal(ok.status, 200);
  assert.ok(ok.body.summary.winnerProductId);
  assert.equal(Array.isArray(ok.body.scores), true);
});
