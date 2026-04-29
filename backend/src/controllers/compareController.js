const { getProductsByIds } = require('../repositories/productsRepository');
const { compareProducts } = require('../services/compareService');
const { validateCompareBody } = require('../validators/compareValidators');
const { HttpError } = require('../utils/httpError');

async function compare(req, res, next) {
  try {
    const { productIds, weights } = validateCompareBody(req.body || {});
    const uniqueIds = [...new Set(productIds.map(Number).filter(Boolean))];
    const selected = await getProductsByIds(uniqueIds);

    if (selected.length < 2) {
      throw new HttpError(400, 'INVALID_INPUT', 'valid products not enough to compare');
    }

    const result = compareProducts(selected, weights);
    return res.json(result);
  } catch (error) {
    return next(error);
  }
}

module.exports = { compare };
