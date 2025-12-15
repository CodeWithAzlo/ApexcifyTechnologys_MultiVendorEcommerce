const router = require('express').Router();
const auth = require('../middlewares/auth.middleware');
const roles = require('../middlewares/roles.middleware');
const orderCtrl = require('../controllers/order.controller');

router.post('/', auth, orderCtrl.createOrder);
router.get('/my', auth, orderCtrl.getOrdersForUser);
router.get('/', auth, roles('admin'), orderCtrl.getAllOrders);

module.exports = router;
