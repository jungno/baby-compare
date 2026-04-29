const test = require('node:test');
const assert = require('node:assert/strict');

const { compareProducts } = require('../src/services/compareService');

const products = [
  { id: 101, price: 129000, rating: 4.5, reviewCount: 210 },
  { id: 205, price: 259000, rating: 4.8, reviewCount: 412 },
  { id: 309, price: 59000, rating: 4.2, reviewCount: 158 },
];

test('compareProducts returns ranking and winner', () => {
  const result = compareProducts(products, { price: 0.3, safety: 0.4, usability: 0.3 });

  assert.equal(Array.isArray(result.scores), true);
  assert.equal(result.scores.length, 3);
  assert.equal(Array.isArray(result.ranking), true);
  assert.equal(result.ranking.length, 3);
  assert.ok(result.summary.winnerProductId);
});

test('weights are normalized when sum is not 1', () => {
  const result = compareProducts(products, { price: 3, safety: 4, usability: 3 });

  const sum = result.weights.price + result.weights.safety + result.weights.usability;
  assert.equal(Number(sum.toFixed(6)), 1);
  assert.equal(Number(result.weights.safety.toFixed(1)), 0.4);
});

test('scores are sorted desc by total', () => {
  const result = compareProducts(products, { price: 0.3, safety: 0.4, usability: 0.3 });

  const totals = result.scores.map((s) => s.total);
  const sorted = [...totals].sort((a, b) => b - a);
  assert.deepEqual(totals, sorted);
});
