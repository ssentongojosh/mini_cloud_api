const prisma = require('../config/prisma.js')

exports.createFile = async (req, res, next) => {
  try {
    // the request is expected to have userId attached
    const uploadedBy = parseInt(req.userId)
    // createFile expects a json from a certain user with the file metadata
    const { fileName, size } = req.body
    
    const file = await prisma.file.create({ data: { filename: fileName, size, uploadedBy } })
    return res.status(201).json(file)

  } catch (error) {
    next(error)
  }
}

exports.getAllFiles = async (req, res, next) => {
  try {
    const uploadedBy = req.userId
    const files = await prisma.file.findMany({ where: { id: uploadedBy } })
    return res.status(201).json(files)

  } catch (error) {
    next(error)
  }
}

