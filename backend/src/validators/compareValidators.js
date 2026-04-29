const { z } = require('zod');
const { HttpError } = require('../utils/httpError');

const compareSchema = z.object({
  productIds: z.array(z.coerce.number().int().positive()).min(2),
  weights: z.object({
    price: z.coerce.number().min(0).optional(),
    safety: z.coerce.number().min(0).optional(),
    usability: z.coerce.number().min(0).optional(),
  }).optional().default({}),
});

function validateCompareBody(body) {
  const result = compareSchema.safeParse(body);
  if (!result.success) {
    throw new HttpError(400, 'INVALID_INPUT', 'validation error', result.error.issues);
  }
  return result.data;
}

module.exports = { validateCompareBody };
