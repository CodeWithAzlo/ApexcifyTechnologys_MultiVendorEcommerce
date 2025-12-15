const Order = require('../models/Order');
const Product = require('../models/Product');

// CREATE ORDER
exports.createOrder = async (req, res) => {
  const user = req.user;

  const items = await Promise.all(
    req.body.items.map(async (item) => {
      const product = await Product.findById(item.product);
      if (!product) throw new Error(`Product not found: ${item.product}`);

      return {
        product: product._id,
        vendor: product.vendor,
        qty: item.qty,
        price: product.price
      };
    })
  );

  const total = items.reduce((sum, it) => sum + it.price * it.qty, 0);

  const order = await Order.create({
    customer: user._id,
    items,
    total
  });

  res.status(201).json(order);
};

// GET CUSTOMER ORDERS
exports.getOrdersForUser = async (req, res) => {
  const orders = await Order.find({ customer: req.user._id })
    .populate('items.product')
    .sort({ createdAt: -1 });

  res.json(orders);
};

// GET ALL ORDERS (for admin)
exports.getAllOrders = async (req, res) => {
  const orders = await Order.find()
    .populate('customer', 'name email')
    .populate('items.product')
    .sort({ createdAt: -1 });

  res.json(orders);
};
