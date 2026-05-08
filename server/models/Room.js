const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  roomNumber: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  images: [{ type: String }],
  capacity: { type: Number, required: true },
  availableBeds: { type: Number, required: true },
  price: { type: Number, required: true },
  facilities: [{ type: String }],
  genderType: { type: String, enum: ['Male', 'Female', 'Unisex'], required: true },
  location: { type: String, required: true },
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Room', roomSchema);
