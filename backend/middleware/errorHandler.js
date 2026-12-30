const errorHandler = (err, req, res, next) => {
  const status = err.statusCode || 500;

  if (req.log) {
    req.log.error({ err }, "Unhandled error in request");
  } else {
    console.error(err);
  }

  res.status(status).json({
    error: true,
    message: status === 500 ? "Internal server error" : err.message,
  });
};

module.exports = errorHandler;
