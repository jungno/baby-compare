const { z } = require('zod');
const { HttpError } = require('../utils/httpError');

const listProductsSchema = z.object({
  q: z.string().trim().optional().default(''),
  category: z.string().trim().optional().default(''),
  page: z.coerce.number().int().min(1).optional().default(1),
  limit: z.coerce.number().int().min(1).max(100).optional().default(20),
  sort: z.enum(['id', 'price', 'rating', 'reviewCount']).optional().default('id'),
  order: z.enum(['asc', 'desc']).optional().default('desc'),
});

function validateListProductsQuery(query) {
  const result = listProductsSchema.safeParse(query);
  if (!result.success) {
    throw new HttpError(400, 'INVALID_INPUT', 'validation error', result.error.issues);
  }
  return result.data;
}

function validateProductId(idValue) {
  const id = Number(idValue);
  if (!Number.isInteger(id) || id <= 0) {
    throw new HttpError(400, 'INVALID_INPUT', 'invalid id');
  }
  return id;
}

module.exports = { validateListProductsQuery, validateProductId };
