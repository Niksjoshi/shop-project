const express = require('express')
const router = express.Router()
const User = require('../models/User')
const {check, validationResult} = require('express-validator')

router.get('/register', (_, res) => res.render('register'))
router.post('/register', [
  check('email').isEmail(), check('password').isLength({min:5})
], async (req, res) => {
  const errors = validationResult(req)
  if (!errors.isEmpty())
    return res.render('register', { errors: errors.array() })
  try {
    const user = new User(req.body)
    await user.save()
    req.session.userId = user._id
    res.redirect('/')
  } catch (e) {
    res.render('register', { errors: [{msg: e.message}] })
  }
})

router.get('/login', (_, res) => res.render('login'))
router.post('/login', [
  check('email').isEmail(), check('password').exists()
], async (req, res) => {
  const errors = validationResult(req)
  if (!errors.isEmpty())
    return res.render('login', { errors: errors.array() })
  const user = await User.findOne({ email: req.body.email })
  if (!user || !await user.comparePassword(req.body.password)) {
    return res.render('login', { errors:[{msg:'Invalid credentials'}] })
  }
  req.session.userId = user._id
  res.redirect('/')
})

router.get('/logout', (req, res) => {
  req.session.destroy(() => res.redirect('/login'))
})
module.exports = router
