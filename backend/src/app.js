const express = require('express');
require('express-async-errors');
const morgan = require('morgan');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const app = express();

app.use(morgan('dev'));
app.use(cors({ origin: process.env.CLIENT_URL || '*', credentials: true }));
app.use(express.json());
app.use(cookieParser());

const authRoutes = require('./routes/auth.routes');
const productRoutes = require('./routes/product.routes');
const orderRoutes = require('./routes/order.routes');
const adminRoutes = require('./routes/admin.routes');

console.log('Mounting routers...');
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);

app.get('/api/health', (req, res) => res.json({ ok: true }));

// === diagnostics for error middleware ===
let errorMiddleware;
try {
  errorMiddleware = require('./middlewares/error.middleware');
  console.log('Loaded error.middleware ->', typeof errorMiddleware);
} catch (err) {
  console.error('Failed to require error.middleware:', err && err.message);
  throw err;
}

// If it's an object with default property (ESM-like), try unwrap
if (errorMiddleware && typeof errorMiddleware === 'object' && typeof errorMiddleware.default === 'function') {
  console.log('Unwrapping default export from error.middleware');
  errorMiddleware = errorMiddleware.default;
}

if (typeof errorMiddleware !== 'function') {
  console.error('ERROR: error.middleware is not a function. It is:', errorMiddleware);
  throw new TypeError('error.middleware must export a function: module.exports = (err, req, res, next) => { ... }');
}

// mount the error middleware (must be last)
app.use(errorMiddleware);

module.exports = app;
