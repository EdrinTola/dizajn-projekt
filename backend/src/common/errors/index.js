class ValidationError extends Error {}

function errorHandler(error, req, res, next) {
  if (error instanceof ValidationError) return res.status(400).json({ error: error.message });
  if (error.type === 'entity.parse.failed') return res.status(400).json({ error: 'JSON i pavlefshëm' });
  console.error(error);
  res.status(500).json({ error: 'Gabim në server' });
}

module.exports = { ValidationError, errorHandler };
