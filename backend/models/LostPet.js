const mongoose = require('mongoose');

const lostPetSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  petName: { type: String, required: true },
  type: { type: String, required: true },
  breed: { type: String },
  description: { type: String, required: true },
  lastSeenLocation: { type: String, required: true },
  locationCoords: {
    lat: { type: Number },
    lng: { type: Number },
  },
  photo: { type: String },
  status: { type: String, enum: ['lost', 'found'], default: 'lost' },
  contactPhone: { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model('LostPet', lostPetSchema);
