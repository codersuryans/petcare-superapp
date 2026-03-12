const mongoose = require('mongoose');

const adoptionSchema = new mongoose.Schema({
  listedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  petName: { type: String, required: true },
  type: { type: String, required: true },
  breed: { type: String },
  age: { type: Number }, // in years or months (represented as decimal, e.g. 0.5 for 6 months)
  description: { type: String, required: true },
  photo: { type: String },
  status: { type: String, enum: ['available', 'pending', 'adopted'], default: 'available' },
  adoptionRequests: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    message: String,
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    createdAt: { type: Date, default: Date.now },
  }],
}, { timestamps: true });

module.exports = mongoose.model('Adoption', adoptionSchema);
