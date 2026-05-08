const express = require('express');
const router = express.Router();
const { createOrder, verifyPayment, getMyPayments, getPayments } = require('../controllers/paymentController');
const { protect, admin } = require('../middleware/auth');

router.post('/order', protect, createOrder);
router.post('/verify', protect, verifyPayment);
router.get('/mypayments', protect, getMyPayments);
router.get('/', protect, admin, getPayments);

module.exports = router;
