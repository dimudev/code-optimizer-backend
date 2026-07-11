import express from 'express'
import { connectDB } from './config/db.js'
import codeRoutes from './routes/code.routes.js'

const app = express()
const PORT = process.env.PORT ?? 3000
app.use(express.json())
await connectDB()

app.use('/api', codeRoutes)

app.listen( PORT, () => {
  console.log(`Express running on port ${PORT}`)
})