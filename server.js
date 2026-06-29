require('dotenv').config()
const errorHandler = require('./src/middlewares/errorHandler.js')
const auth = require('./src/middlewares/auth.js')
const express = require('express')
const app = express()
const UserRoutes = require('./src/routes/userRoutes.js')
const FileRoutes = require('./src/routes/fileRoutes.js')
app.use(express.json())
app.use('/api/user', UserRoutes)
app.use(auth)
app.use('/api/files', FileRoutes)


app.use(errorHandler)
console.log("DATABASE_URL loaded", !!process.env.DATABASE_URL)
app.listen(3000, () => {
  console.log(`listening on port 3000`)
})
