const asyncHandler = require('../utils/asyncHandler');
const Booking = require('../models/Booking');
const Room = require('../models/Room');

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
const createBooking = asyncHandler(async (req, res) => {
  const { roomId, checkInDate, rentAmount } = req.body;

  const room = await Room.findById(roomId);
  if (!room || room.availableBeds < 1) {
    res.status(400);
    throw new Error('Room is not available');
  }

  const booking = new Booking({
    userId: req.user._id,
    roomId,
    checkInDate,
    rentAmount,
  });

  const createdBooking = await booking.save();
  
  // Decrease available beds
  room.availableBeds -= 1;
  await room.save();

  res.status(201).json(createdBooking);
});

// @desc    Get user bookings
// @route   GET /api/bookings/mybookings
// @access  Private
const getMyBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({ userId: req.user._id }).populate('roomId');
  res.json(bookings);
});

// @desc    Get all bookings
// @route   GET /api/bookings
// @access  Private/Admin
const getBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({}).populate('userId', 'name email').populate('roomId', 'roomNumber title');
  res.json(bookings);
});

// @desc    Update booking status
// @route   PUT /api/bookings/:id/status
// @access  Private/Admin
const updateBookingStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const booking = await Booking.findById(req.params.id);

  if (booking) {
    booking.status = status;
    await booking.save();
    
    // If cancelled, increase room availability
    if (status === 'Cancelled') {
      const room = await Room.findById(booking.roomId);
      if (room) {
        room.availableBeds += 1;
        await room.save();
      }
    }
    
    res.json(booking);
  } else {
    res.status(404);
    throw new Error('Booking not found');
  }
});

module.exports = { createBooking, getMyBookings, getBookings, updateBookingStatus };
