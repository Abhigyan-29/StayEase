const asyncHandler = require('../utils/asyncHandler');
const Room = require('../models/Room');

// @desc    Get all rooms
// @route   GET /api/rooms
// @access  Public
const getRooms = asyncHandler(async (req, res) => {
  const rooms = await Room.find({});
  res.json(rooms);
});

// @desc    Get single room
// @route   GET /api/rooms/:id
// @access  Public
const getRoomById = asyncHandler(async (req, res) => {
  const room = await Room.findById(req.params.id);
  if (room) {
    res.json(room);
  } else {
    res.status(404);
    throw new Error('Room not found');
  }
});

// @desc    Create a room
// @route   POST /api/rooms
// @access  Private/Admin
const createRoom = asyncHandler(async (req, res) => {
  const { roomNumber, title, description, capacity, price, facilities, genderType, location } = req.body;

  const roomExists = await Room.findOne({ roomNumber });
  if (roomExists) {
    res.status(400);
    throw new Error('Room already exists');
  }

  const room = new Room({
    roomNumber,
    title,
    description,
    capacity,
    availableBeds: capacity,
    price,
    facilities,
    genderType,
    location,
    ownerId: req.user._id,
    images: req.body.images || [],
  });

  const createdRoom = await room.save();
  res.status(201).json(createdRoom);
});

// @desc    Update a room
// @route   PUT /api/rooms/:id
// @access  Private/Admin
const updateRoom = asyncHandler(async (req, res) => {
  const room = await Room.findById(req.params.id);

  if (room) {
    room.title = req.body.title || room.title;
    room.description = req.body.description || room.description;
    room.price = req.body.price || room.price;
    room.facilities = req.body.facilities || room.facilities;
    room.images = req.body.images || room.images;
    // more fields as needed

    const updatedRoom = await room.save();
    res.json(updatedRoom);
  } else {
    res.status(404);
    throw new Error('Room not found');
  }
});

// @desc    Delete a room
// @route   DELETE /api/rooms/:id
// @access  Private/Admin
const deleteRoom = asyncHandler(async (req, res) => {
  const room = await Room.findById(req.params.id);

  if (room) {
    await Room.deleteOne({ _id: room._id });
    res.json({ message: 'Room removed' });
  } else {
    res.status(404);
    throw new Error('Room not found');
  }
});

module.exports = { getRooms, getRoomById, createRoom, updateRoom, deleteRoom };
