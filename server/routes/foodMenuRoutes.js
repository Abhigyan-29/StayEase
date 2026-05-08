const express = require('express');
const router = express.Router();
const { getFoodMenu, upsertFoodMenu } = require('../controllers/foodMenuController');
const { protect, admin } = require('../middleware/auth');

router.route('/').get(getFoodMenu).post(protect, admin, upsertFoodMenu);

module.exports = router;
