// backend/src/routes/product.routes.js
const router = require('express').Router();
const productCtrl = require('../controllers/product.controller');
const auth = require('../middlewares/auth.middleware');
const roles = require('../middlewares/roles.middleware');

router.get('/', productCtrl.listProducts);
router.get('/:id', productCtrl.getProduct);
router.post('/', auth, roles('vendor','admin'), productCtrl.createProduct);
router.put('/:id', auth, productCtrl.updateProduct);

module.exports = router;
