// backend/src/routes/admin.routes.js
const router = require('express').Router();
const auth = require('../middlewares/auth.middleware');
const roles = require('../middlewares/roles.middleware');
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');

// GET /api/admin/users  -> list users (admin only)
router.get('/users', auth, roles('admin'), async (req, res, next) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) { next(err); }
});

// DELETE /api/admin/products/:id  -> delete product (admin only)
router.delete('/products/:id', auth, roles('admin'), async (req, res, next) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err) { next(err); }
});

// GET /api/admin/orders -> list all orders (admin only)
router.get('/orders', auth, roles('admin'), async (req, res, next) => {
  try {
    const orders = await Order.find().populate('customer', 'name email').populate('items.product');
    res.json(orders);
  } catch (err) { next(err); }
});

module.exports = router;
