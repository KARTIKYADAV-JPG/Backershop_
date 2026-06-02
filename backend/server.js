const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')

const app = express()
const PORT = 1000

app.use(cors())
app.use(express.json())

mongoose.connect('mongodb://127.0.0.1:27017/kartikproject')
  .then(() => console.log('MongoDB connected'))
  .catch((e) => console.log('MongoDB error:', e.message))

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true },
  password: { type: String, required: true },
}, { timestamps: true })

const Login = mongoose.model('login1', userSchema)

app.get('/', (req, res) => {
  res.json({ message: 'Backer Shop backend running' })
})

app.post('/login', async (req, res) => {
  try {
    const username = req.body.user || req.body.username
    const { email, password } = req.body

    if (!username || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' })
    }

    const savedUser = await Login.create({ username, email, password })
    return res.status(201).json({
      message: 'Login data saved successfully',
      user: {
        id: savedUser._id,
        username: savedUser.username,
        email: savedUser.email,
      }
    })
  } catch (error) {
    return res.status(500).json({ message: 'Server error', error: error.message })
  }
})

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`))
