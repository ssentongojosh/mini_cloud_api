const express = require('express')
const router = express.Router()
const { createFile, getAllFiles } = require('../controllers/FileController.js')

router.post('/', createFile)
router.get('/my-files',getAllFiles)

module.exports = router
