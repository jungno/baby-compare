const pool = require('../../db');

function parseJsonField(value, fallback) {
  if (value == null) return fallback;
  if (typeof value === 'string') {
    try {
      return JSON.parse(value);
    } catch {
      return fallback;
    }
  }
  if (typeof value === 'object') return value;
  return fallback;
}

function toProduct(row) {
  return {
    id: row.id,
    name: row.name,
    brand: row.brand,
    category: row.category,
    price: row.price,
    rating: Number(row.rating),
    reviewCount: row.review_count,
    specs: parseJsonField(row.specs_json, {}),
    pros: parseJsonField(row.pros_json, []),
    cons: parseJsonField(row.cons_json, []),
    sourceUrl: row.source_url,
  };
}

async function listProducts({ q = '', category = '', page = 1, limit = 20, sort = 'id', order = 'desc' }) {
  const conditions = [];
  const params = [];

  if (q) {
    conditions.push('(name LIKE ? OR brand LIKE ?)');
    params.push(`%${q}%`, `%${q}%`);
  }
  if (category) {
    conditions.push('category = ?');
    params.push(category);
  }

  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  const offset = (page - 1) * limit;
  const sortMap = {
    id: 'id',
    price: 'price',
    rating: 'rating',
    reviewCount: 'review_count',
  };
  const orderSql = order === 'asc' ? 'ASC' : 'DESC';
  const sortColumn = sortMap[sort] || 'id';

  const [items] = await pool.query(
    `SELECT id, name, brand, category, price, rating, review_count
     FROM products
     ${where}
     ORDER BY ${sortColumn} ${orderSql}, id DESC
     LIMIT ? OFFSET ?`,
    [...params, limit, offset],
  );

  const [countRows] = await pool.query(
    `SELECT COUNT(*) AS total FROM products ${where}`,
    params,
  );

  return {
    items: items.map((r) => ({
      id: r.id,
      name: r.name,
      brand: r.brand,
      category: r.category,
      price: r.price,
      rating: Number(r.rating),
      reviewCount: r.review_count,
    })),
    total: countRows[0]?.total || 0,
  };
}

async function getProductById(id) {
  const [rows] = await pool.query(
    `SELECT id, name, brand, category, price, rating, review_count, specs_json, pros_json, cons_json, source_url
     FROM products
     WHERE id = ?`,
    [id],
  );
  if (!rows.length) return null;
  return toProduct(rows[0]);
}

async function getProductsByIds(ids = []) {
  if (!ids.length) return [];
  const placeholders = ids.map(() => '?').join(',');
  const [rows] = await pool.query(
    `SELECT id, name, brand, category, price, rating, review_count, specs_json, pros_json, cons_json, source_url
     FROM products
     WHERE id IN (${placeholders})`,
    ids,
  );
  const map = new Map(rows.map((r) => [r.id, toProduct(r)]));
  return ids.map((id) => map.get(id)).filter(Boolean);
}

module.exports = { listProducts, getProductById, getProductsByIds };
