const express = require('express')
const router = express.Router()
const Product = require('../models/product')

router.get('/', (_, res) => res.render('home'))
router.get('/products', async (_, res) => {
  const products = await Product.find()
  res.render('products', { products })
})
router.get('/payment/:id', async (req, res) => {
  if (!req.session.userId)
    return res.redirect('/login')
  const product = await Product.findById(req.params.id)
  res.render('payment', { product })
})
router.post('/payment/:id', (req, res) => {
  // simulate payment success
  res.redirect('/thankyou')
})
router.get('/thankyou', (req, res) => res.render('thankyou'))
module.exports = router
