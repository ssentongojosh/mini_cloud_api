

const errorHandler = function (err, req, res, next) {
  console.error(err)
  return res.status(500).json({ err: 'internal server error' })
}

module.exports = errorHandler;


