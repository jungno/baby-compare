const crypto = require('crypto');

function createCoupangAuth(path, method) {
  const accessKey = process.env.COUPANG_ACCESS_KEY;
  const secretKey = process.env.COUPANG_SECRET_KEY;

  if (!accessKey || !secretKey) {
    throw new Error('COUPANG_ACCESS_KEY/COUPANG_SECRET_KEY is missing');
  }

  const datetime = new Date().toISOString().replace(/[-:TZ.]/g, '').slice(0, 14);
  const message = `${datetime}${method}${path}`;
  const signature = crypto.createHmac('sha256', secretKey).update(message).digest('hex');

  return `CEA algorithm=HmacSHA256, access-key=${accessKey}, signed-date=${datetime}, signature=${signature}`;
}

async function fetchCoupangProducts({ keyword = '유모차', limit = 20 } = {}) {
  const path = `/v2/providers/affiliate_open_api/apis/openapi/products/search?keyword=${encodeURIComponent(keyword)}&limit=${limit}`;
  const authorization = createCoupangAuth(path, 'GET');

  const res = await fetch(`https://api-gateway.coupang.com${path}`, {
    headers: { Authorization: authorization },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Coupang API error ${res.status}: ${text.slice(0, 200)}`);
  }

  const data = await res.json();
  return data?.data?.productData || [];
}

module.exports = { fetchCoupangProducts };
