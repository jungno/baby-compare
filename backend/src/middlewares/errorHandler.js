function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  const code = err.code || 'INTERNAL_ERROR';
  const message = err.message || 'internal server error';
  const details = err.details;

  const payload = { code, message };
  if (details) payload.details = details;

  if (status >= 500) console.error(err);
  res.status(status).json(payload);
}

module.exports = { errorHandler };
