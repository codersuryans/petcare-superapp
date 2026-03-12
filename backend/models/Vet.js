const mongoose = require('mongoose');

const vetSchema = new mongoose.Schema({
  name: { type: String, required: true },
  specialty: { type: String },
  clinicName: { type: String },
  address: { type: String },
  location: {
    lat: { type: Number },
    lng: { type: Number },
  },
  contact: {
    phone: { type: String },
    email: { type: String },
  },
  rating: { type: Number, default: 0 },
  reviews: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    comment: String,
    rating: Number,
  }],
}, { timestamps: true });

module.exports = mongoose.model('Vet', vetSchema);
