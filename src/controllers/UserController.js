const prisma = require('../config/prisma.js')

exports.createUser = async (req, res, next) => {
  try {
    const { name, email } = req.body
    const newUser = await prisma.user.create({ data: { name, email } })
    res.status(201).json(newUser)
  } catch (error) {
    if (error.code == 'P2002') {
      return res.status(400).json({ error: 'Email already in use' })
    }
    next(error)
  }
}

exports.getUserById = async (req, res, next) => {
  try {
    const id = req.params.id
    if (isNaN(id)) {
      console.log('userId is not a number')
      return res.status(400).json({ error: "Bad Request" })
    }
    const userId = parseInt(id)
    const user = await prisma.user.findUnique({ where: { id: userId }, include: { files: true } })
    if (!user) { return res.status(404).json({ error: 'User not found' }) }
    res.json(user)
  } catch (error) {
    next(error)

  }
}

