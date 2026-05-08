const asyncHandler = require('../utils/asyncHandler');
const Payment = require('../models/Payment');
const Razorpay = require('razorpay');
const crypto = require('crypto');

// @desc    Create Razorpay Order
// @route   POST /api/payments/order
// @access  Private
const createOrder = asyncHandler(async (req, res) => {
  const { amount } = req.body;

  try {
    const instance = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_mock_key',
      key_secret: process.env.RAZORPAY_KEY_SECRET || 'rzp_test_mock_secret',
    });

    const options = {
      amount: amount * 100, // amount in smallest currency unit
      currency: 'INR',
      receipt: `receipt_order_${Date.now()}`,
    };

    const order = await instance.orders.create(options);

    if (!order) return res.status(500).send('Some error occured');

    res.json(order);
  } catch (error) {
    res.status(500);
    throw new Error('Error creating Razorpay order');
  }
});

// @desc    Verify Payment
// @route   POST /api/payments/verify
// @access  Private
const verifyPayment = asyncHandler(async (req, res) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    amount,
  } = req.body;

  const body = razorpay_order_id + '|' + razorpay_payment_id;

  const expectedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || 'rzp_test_mock_secret')
    .update(body.toString())
    .digest('hex');

  const isAuthentic = expectedSignature === razorpay_signature;

  if (isAuthentic) {
    // Save payment in database
    const payment = new Payment({
      userId: req.user._id,
      amount: amount, // Save actual amount, not paise
      paymentMethod: 'Razorpay',
      transactionId: razorpay_payment_id,
      status: 'Success',
    });

    await payment.save();

    res.json({ message: 'Payment successfully verified', payment });
  } else {
    res.status(400);
    throw new Error('Invalid signature');
  }
});

// @desc    Get user payments
// @route   GET /api/payments/mypayments
// @access  Private
const getMyPayments = asyncHandler(async (req, res) => {
  const payments = await Payment.find({ userId: req.user._id });
  res.json(payments);
});

// @desc    Get all payments
// @route   GET /api/payments
// @access  Private/Admin
const getPayments = asyncHandler(async (req, res) => {
  const payments = await Payment.find({}).populate('userId', 'name email');
  res.json(payments);
});

module.exports = { createOrder, verifyPayment, getMyPayments, getPayments };
