function clampWeight(value, fallback) {
  const n = Number(value);
  if (Number.isNaN(n) || n < 0) return fallback;
  return n;
}

function normalizeWeights(input = {}) {
  const w = {
    price: clampWeight(input.price, 0.3),
    safety: clampWeight(input.safety, 0.4),
    usability: clampWeight(input.usability, 0.3),
  };
  const sum = w.price + w.safety + w.usability || 1;
  return {
    price: w.price / sum,
    safety: w.safety / sum,
    usability: w.usability / sum,
  };
}

function priceScore(price, maxPrice) {
  if (!maxPrice || maxPrice <= 0) return 100;
  return Math.max(0, 100 - (price / maxPrice) * 100);
}

function reviewReliabilityFactor(reviewCount) {
  const minReviews = 30;
  if (reviewCount >= minReviews) return 1;
  return 0.8 + (reviewCount / minReviews) * 0.2;
}

function categorySafetyBias(category) {
  const biasByCategory = {
    stroller: 1.08,
    carrier: 1.06,
    carseat: 1.1,
    warmer: 0.98,
    bottle: 0.98,
  };
  return biasByCategory[String(category || '').toLowerCase()] || 1;
}

function safetyScore(rating, category, reviewCount) {
  const base = Math.min(100, Math.max(0, (rating / 5) * 100));
  const withBias = Math.min(100, base * categorySafetyBias(category));
  return withBias * reviewReliabilityFactor(reviewCount);
}

function usabilityScore(reviewCount) {
  return Math.min(100, Math.max(0, Math.log10(reviewCount + 1) * 40));
}

function buildReason(winner, runnerUp, weights) {
  if (!winner) return '비교 가능한 상품이 부족합니다.';

  const labelMap = { price: '가격', safety: '안전성', usability: '사용성' };

  if (!runnerUp) {
    const [priorityKey] = Object.entries(weights).sort((a, b) => b[1] - a[1])[0];
    return `${labelMap[priorityKey]} 가중치 기준으로 가장 우수합니다.`;
  }

  const diff = {
    price: winner.breakdown.price - runnerUp.breakdown.price,
    safety: winner.breakdown.safety - runnerUp.breakdown.safety,
    usability: winner.breakdown.usability - runnerUp.breakdown.usability,
  };
  const strongest = Object.entries(diff).sort((a, b) => b[1] - a[1])[0];
  const strongestLabel = labelMap[strongest[0]];
  const gap = Math.abs(winner.total - runnerUp.total).toFixed(1);

  if (Number(gap) < 0.5) {
    return `상위 2개 상품 점수차가 매우 작아 (${gap}점), ${strongestLabel} 지표에서 근소 우세입니다.`;
  }

  return `${strongestLabel} 항목 우세로 2위 대비 총점 ${gap}점 앞섰습니다.`;
}

function compareProducts(products, weightsInput) {
  const weights = normalizeWeights(weightsInput);
  const maxPrice = Math.max(...products.map((p) => p.price));

  const scores = products.map((p) => {
    const breakdown = {
      price: priceScore(p.price, maxPrice) * weights.price,
      safety: safetyScore(p.rating, p.category, p.reviewCount) * weights.safety,
      usability: usabilityScore(p.reviewCount) * weights.usability,
    };
    const total = Number((breakdown.price + breakdown.safety + breakdown.usability).toFixed(2));
    return { productId: p.id, total, breakdown };
  });

  scores.sort((a, b) => {
    const delta = b.total - a.total;
    if (Math.abs(delta) >= 0.01) return delta;
    return b.breakdown.safety - a.breakdown.safety;
  });

  const winner = scores[0];
  const runnerUp = scores[1];

  return {
    summary: {
      winnerProductId: winner?.productId || null,
      reason: buildReason(winner, runnerUp, weights),
    },
    scores,
    ranking: scores.map((s) => s.productId),
    weights,
  };
}

module.exports = { compareProducts };
