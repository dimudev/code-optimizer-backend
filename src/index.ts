import express from 'express'
import { connectDB } from './config/db.js'

const app = express()
const PORT = process.env.PORT ?? 3000
await connectDB()

app.get('/', (req, res)=> {
  res.send('Hello world')
}) 

app.listen( PORT, () => {
  console.log(`Express running on port ${PORT}`)
})