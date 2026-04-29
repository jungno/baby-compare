require('dotenv').config();
const pool = require('../db');

const categories = [
  { key: 'stroller', names: ['절충형 유모차', '휴대용 유모차', '디럭스 유모차'] },
  { key: 'carrier', names: ['아기띠', '힙시트', '슬링 캐리어'] },
  { key: 'carseat', names: ['신생아 카시트', '회전형 카시트', '주니어 카시트'] },
  { key: 'warmer', names: ['젖병 워머', '분유 포트', '이유식 워머'] },
  { key: 'bottle', names: ['젖병 세트', '실리콘 젖병', 'PPSU 젖병'] },
  { key: 'monitor', names: ['베이비 모니터', '수면 센서', '온습도 모니터'] },
];

const brands = ['뉴맘', '코지베베', '리틀홈', '맘스픽', '베베케어', '포근데이', '스윗키즈', '안심베이비'];

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick(arr) {
  return arr[rand(0, arr.length - 1)];
}

function makeProduct(id) {
  const category = pick(categories);
  const name = `${pick(category.names)} ${String.fromCharCode(65 + (id % 26))}${id % 10}`;
  const brand = pick(brands);
  const price = rand(39000, 499000);
  const rating = (rand(38, 50) / 10).toFixed(1);
  const reviewCount = rand(25, 1800);

  return {
    id,
    name,
    brand,
    category: category.key,
    price,
    rating,
    reviewCount,
    specs: {
      warranty: '1년',
      origin: 'KR',
      weight: `${rand(2, 9)}.${rand(0, 9)}kg`,
    },
    pros: ['가성비 좋음', '사용이 편함'],
    cons: ['재고 변동 있음'],
    sourceUrl: `https://example.com/products/${id}`,
  };
}

async function run() {
  const products = Array.from({ length: 80 }, (_, i) => makeProduct(1001 + i));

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
      p.category,
      p.price,
      p.rating,
      p.reviewCount,
      JSON.stringify(p.specs),
      JSON.stringify(p.pros),
      JSON.stringify(p.cons),
      p.sourceUrl,
    ]);
  }

  const [rows] = await pool.query('SELECT COUNT(*) AS total FROM products');
  console.log(`Seed complete. products=${rows[0].total}`);
  await pool.end();
}

run().catch(async (err) => {
  console.error(err);
  await pool.end();
  process.exit(1);
});
