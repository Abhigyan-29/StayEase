const asyncHandler = require('../utils/asyncHandler');
const Complaint = require('../models/Complaint');

// @desc    Create a complaint
// @route   POST /api/complaints
// @access  Private
const createComplaint = asyncHandler(async (req, res) => {
  const { roomId, title, description, priority } = req.body;

  const complaint = new Complaint({
    userId: req.user._id,
    roomId,
    title,
    description,
    priority,
  });

  const createdComplaint = await complaint.save();
  res.status(201).json(createdComplaint);
});

// @desc    Get user complaints
// @route   GET /api/complaints/mycomplaints
// @access  Private
const getMyComplaints = asyncHandler(async (req, res) => {
  const complaints = await Complaint.find({ userId: req.user._id }).populate('roomId', 'roomNumber');
  res.json(complaints);
});

// @desc    Get all complaints
// @route   GET /api/complaints
// @access  Private/Admin
const getComplaints = asyncHandler(async (req, res) => {
  const complaints = await Complaint.find({}).populate('userId', 'name').populate('roomId', 'roomNumber');
  res.json(complaints);
});

// @desc    Update complaint status
// @route   PUT /api/complaints/:id
// @access  Private/Admin
const updateComplaintStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const complaint = await Complaint.findById(req.params.id);

  if (complaint) {
    complaint.status = status;
    const updatedComplaint = await complaint.save();
    res.json(updatedComplaint);
  } else {
    res.status(404);
    throw new Error('Complaint not found');
  }
});

module.exports = { createComplaint, getMyComplaints, getComplaints, updateComplaintStatus };
