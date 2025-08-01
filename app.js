require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const bodyParser = require('body-parser')
const cookieParser = require('cookie-parser')
const session = require('express-session')

const indexRoutes = require('./routes/indexRoutes')
const authRoutes = require('./routes/authRoutes')
const productRoutes = require('./routes/productRoutes')

const app = express()
app.use(bodyParser.urlencoded({ extended: false }))
app.use(express.static('public'))
app.set('view engine', 'ejs')
app.use(cookieParser())
app.use(session({
  secret: process.env.SESSION_SECRET || 'secret123',
  resave: false, saveUninitialized: false,
  cookie: { maxAge: 600000 }
}))

mongoose.connect(process.env.MONGODB_URI,
  { useNewUrlParser: true, useUnifiedTopology: true }
).then(() => console.log('Connected to DB'))
  .catch(err => console.error(err))

app.use((req, res, next) => {
  res.locals.currentUser = req.session.userId
  next()
})

app.use('/', indexRoutes)
app.use('/', authRoutes)
app.use('/products', productRoutes)

const PORT = process.env.PORT || 3001
app.listen(PORT, () => console.log(`Server on http://localhost:${PORT}`))
