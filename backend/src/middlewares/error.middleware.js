module.exports = (err, req, res, next) => {
  console.error(err && err.stack ? err.stack : err);
  const status = err && err.statusCode ? err.statusCode : 500;
  const message = err && err.message ? err.message : 'Internal Server Error';
  res.status(status).json({ message });
};
