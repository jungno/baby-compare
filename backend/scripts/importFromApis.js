require('dotenv').config();
const pool = require('../db');
const { fetchNaverShopping } = require('../src/services/ingestion/naverClient');
const { fetchCoupangProducts } = require('../src/services/ingestion/coupangClient');
const { normalizeNaverItem, normalizeCoupangItem } = require('../src/services/ingestion/normalize');
const { upsertProducts } = require('../src/services/ingestion/importProducts');

async function run() {
  const keyword = process.argv[2] || '유모차';
  const all = [];

  try {
    const naverItems = await fetchNaverShopping({ query: keyword, display: 30 });
    all.push(...naverItems.map((it) => normalizeNaverItem(it)));
    console.log(`Naver fetched: ${naverItems.length}`);
  } catch (e) {
    console.warn(`Naver skipped: ${e.message}`);
  }

  try {
    const coupangItems = await fetchCoupangProducts({ keyword, limit: 30 });
    all.push(...coupangItems.map((it) => normalizeCoupangItem(it)));
    console.log(`Coupang fetched: ${coupangItems.length}`);
  } catch (e) {
    console.warn(`Coupang skipped: ${e.message}`);
  }

  const unique = Array.from(new Map(all.map((p) => [p.id, p])).values());
  const result = await upsertProducts(unique);
  console.log(`Imported products: ${result.imported}`);

  const [rows] = await pool.query('SELECT COUNT(*) AS total FROM products');
  console.log(`Total products in DB: ${rows[0].total}`);

  await pool.end();
}

run().catch(async (err) => {
  console.error(err);
  await pool.end();
  process.exit(1);
});
