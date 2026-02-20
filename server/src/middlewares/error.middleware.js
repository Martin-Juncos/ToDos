function createErrorResponse(code, message, details) {
  return {
    error: {
      code,
      message,
      details: details || null
    }
  };
}

function notFoundHandler(req, res) {
  res.status(404).json(createErrorResponse('NOT_FOUND', 'Recurso no encontrado.'));
}

function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  console.error(err);

  const status = err.status || 500;
  const code = err.code || 'INTERNAL_SERVER_ERROR';
  const message = err.message || 'Error interno del servidor.';

  return res.status(status).json(createErrorResponse(code, message, err.details));
}

module.exports = {
  createErrorResponse,
  notFoundHandler,
  errorHandler
};
