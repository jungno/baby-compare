const pool = require('../../../db');

async function upsertProducts(products = []) {
  const sql = `
    INSERT INTO products
      (id, name, brand, category, price, rating, review_count, specs_json, pros_json, cons_json, source_url)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE
      name = VALUES(name),
      brand = VALUES(brand),
      category = VALUES(category),
      price = VALUES(price),
      rating = VALUES(rating),
      review_count = VALUES(review_count),
      specs_json = VALUES(specs_json),
      pros_json = VALUES(pros_json),
      cons_json = VALUES(cons_json),
      source_url = VALUES(source_url)
  `;

  for (const p of products) {
    await pool.query(sql, [
      p.id,
      p.name,
      p.brand,
      p.category || 'etc',
      Number(p.price || 0),
      Number(p.rating || 0),
      Number(p.reviewCount || 0),
      JSON.stringify(p.specs || {}),
      JSON.stringify(p.pros || []),
      JSON.stringify(p.cons || []),
      p.sourceUrl || null,
    ]);
  }

  return { imported: products.length };
}

module.exports = { upsertProducts };
