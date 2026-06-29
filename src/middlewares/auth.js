const prisma = require('../config/prisma.js')

const auth = async function (req, res, next) {

  const id = req.headers['x-user-id']
  if (isNaN(id)) {
    return res.status(401).json({ error: 'Unauthorized' })

  }
  const userId = parseInt(id)
  const user = await prisma.user.findUnique({ where: { id: userId } })
  if (!user) { return res.status(404).json({ error: 'User not found' }) }

  req.userId = userId
  next()
}

module.exports = auth
