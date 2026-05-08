const asyncHandler = require('../utils/asyncHandler');
const FoodMenu = require('../models/FoodMenu');

// @desc    Get food menu
// @route   GET /api/foodmenu
// @access  Public
const getFoodMenu = asyncHandler(async (req, res) => {
  const menu = await FoodMenu.find({});
  res.json(menu);
});

// @desc    Create or update food menu
// @route   POST /api/foodmenu
// @access  Private/Admin
const upsertFoodMenu = asyncHandler(async (req, res) => {
  const { day, breakfast, lunch, dinner } = req.body;

  let menu = await FoodMenu.findOne({ day });

  if (menu) {
    menu.breakfast = breakfast || menu.breakfast;
    menu.lunch = lunch || menu.lunch;
    menu.dinner = dinner || menu.dinner;
    await menu.save();
    res.json(menu);
  } else {
    menu = new FoodMenu({
      day,
      breakfast,
      lunch,
      dinner,
    });
    const createdMenu = await menu.save();
    res.status(201).json(createdMenu);
  }
});

module.exports = { getFoodMenu, upsertFoodMenu };
