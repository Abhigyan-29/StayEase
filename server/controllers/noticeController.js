const asyncHandler = require('../utils/asyncHandler');
const Notice = require('../models/Notice');

// @desc    Get all notices
// @route   GET /api/notices
// @access  Public (or Private to tenants)
const getNotices = asyncHandler(async (req, res) => {
  const notices = await Notice.find({}).sort({ createdAt: -1 }).populate('createdBy', 'name');
  res.json(notices);
});

// @desc    Create a notice
// @route   POST /api/notices
// @access  Private/Admin
const createNotice = asyncHandler(async (req, res) => {
  const { title, description } = req.body;

  const notice = new Notice({
    title,
    description,
    createdBy: req.user._id,
  });

  const createdNotice = await notice.save();
  
  // Broadcast to all connected clients using Socket.io
  const io = req.app.get('io');
  if (io) {
    io.emit('newNotice', createdNotice);
  }

  res.status(201).json(createdNotice);
});

// @desc    Delete a notice
// @route   DELETE /api/notices/:id
// @access  Private/Admin
const deleteNotice = asyncHandler(async (req, res) => {
  const notice = await Notice.findById(req.params.id);

  if (notice) {
    await Notice.deleteOne({ _id: notice._id });
    res.json({ message: 'Notice removed' });
  } else {
    res.status(404);
    throw new Error('Notice not found');
  }
});

module.exports = { getNotices, createNotice, deleteNotice };
