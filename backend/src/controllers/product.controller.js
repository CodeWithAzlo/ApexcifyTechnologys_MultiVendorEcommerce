const Product = require('../models/Product');

/**
 * Create product (vendor or admin)
 */
exports.createProduct = async (req, res) => {
  const data = { ...req.body, vendor: req.user._id };
  const product = await Product.create(data);
  res.status(201).json(product);
};

/**
 * List products (safe)
 * Response: { data: [...], meta: { total, page, limit, pages } }
 */
exports.listProducts = async (req, res, next) => {
  try {
    const { vendor, q } = req.query;
    let page = parseInt(req.query.page, 10);
    if (Number.isNaN(page) || page < 1) page = 1;
    let limit = parseInt(req.query.limit, 10);
    if (Number.isNaN(limit) || limit < 1 || limit > 100) limit = 20;

    const filter = {};
    if (vendor) filter.vendor = vendor;
    if (q) filter.title = { $regex: q, $options: 'i' };

    const skip = (page - 1) * limit;

    const [products, total] = await Promise.all([
      Product.find(filter).skip(skip).limit(limit).populate('vendor', 'name email').lean(),
      Product.countDocuments(filter)
    ]);

    res.json({
      data: products,
      meta: { total, page, limit, pages: Math.ceil(total / limit) }
    });
  } catch (err) {
    console.error('listProducts error:', err && err.stack ? err.stack : err);
    next(err);
  }
};

/**
 * Get single product
 */
exports.getProduct = async (req, res) => {
  const product = await Product.findById(req.params.id).populate('vendor', 'name email');
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
};

/**
 * Update product (vendor or admin)
 */
exports.updateProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Not found' });
  if (!product.vendor.equals(req.user._id) && req.user.role !== 'admin') return res.status(403).json({ message: 'Not allowed' });
  Object.assign(product, req.body);
  await product.save();
  res.json(product);
};
