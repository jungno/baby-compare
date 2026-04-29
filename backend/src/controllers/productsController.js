const { listProducts: listProductsRepo, getProductById } = require('../repositories/productsRepository');
const { validateListProductsQuery, validateProductId } = require('../validators/productValidators');
const { HttpError } = require('../utils/httpError');

async function listProducts(req, res, next) {
  try {
    const query = validateListProductsQuery(req.query);

    const result = await listProductsRepo(query);

    res.json({
      items: result.items,
      pagination: {
        page: query.page,
        limit: query.limit,
        total: result.total,
      },
    });
  } catch (error) {
    next(error);
  }
}

async function getProduct(req, res, next) {
  try {
    const id = validateProductId(req.params.id);
    const product = await getProductById(id);
    if (!product) throw new HttpError(404, 'NOT_FOUND', 'Not found');
    return res.json(product);
  } catch (error) {
    return next(error);
  }
}

module.exports = { listProducts, getProduct };
