require('dotenv').config()
const express = require('express')
const cors = require('cors')
const bcrypt = require('bcryptjs')
const { Pool } = require('pg')
const jwt = require('jsonwebtoken')

const app = express()
app.use(cors({ origin: 'http://localhost:5173', credentials: true }))
app.use(express.json())
const PORT = 3000
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
})
app.get('/api/main', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM img2')
    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ error: `Server error: ${error.message}` })
  }
})
app.get('/api/textswag', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM textswag ORDER BY id ASC')
    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ error: `Server error: ${error.message}` })
  }
})
app.get('/api/YEZZY', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM "YEZZY" ORDER BY id ASC')
    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ error: `Server error: ${error.message}` })
  }
})
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})