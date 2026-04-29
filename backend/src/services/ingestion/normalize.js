function toNumber(value, fallback = 0) {
  const n = Number(String(value).replace(/[^0-9.]/g, ''));
  return Number.isFinite(n) ? n : fallback;
}

function normalizeNaverItem(item, idBase = 200000) {
  return {
    id: idBase + Math.abs(hashCode(item.link || item.title || String(Math.random())) % 100000),
    name: String(item.title || '').replace(/<[^>]+>/g, '').trim() || '이름 없음',
    brand: item.brand || item.maker || '브랜드 미상',
    category: 'stroller',
    price: toNumber(item.lprice, 0),
    rating: 4.2,
    reviewCount: 50,
    specs: { source: 'naver' },
    pros: ['실구매 데이터 기반'],
    cons: [],
    sourceUrl: item.link || null,
  };
}

function normalizeCoupangItem(item, idBase = 300000) {
  return {
    id: idBase + Math.abs(hashCode(item.productUrl || item.productName || String(Math.random())) % 100000),
    name: item.productName || '이름 없음',
    brand: item.brand || '브랜드 미상',
    category: 'stroller',
    price: toNumber(item.salePrice || item.price, 0),
    rating: Number(item.rating || 4.2),
    reviewCount: Number(item.reviewCount || 0),
    specs: { source: 'coupang' },
    pros: ['실구매 데이터 기반'],
    cons: [],
    sourceUrl: item.productUrl || null,
  };
}

function hashCode(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i += 1) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return hash;
}

module.exports = { normalizeNaverItem, normalizeCoupangItem };
