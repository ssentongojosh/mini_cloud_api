const express = require('express')
const router = express.Router()


const {createUser, getUserById } = require("../controllers/UserController")

router.post("/", createUser,)
router.get("/:id",getUserById)

module.exports = router
