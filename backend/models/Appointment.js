const mongoose = require('mongoose');

const appointmentSchema = mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    pet: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Pet' },
    vet: { type: mongoose.Schema.Types.ObjectId, ref: 'Vet' },
    vetName: { type: String },
    clinicName: { type: String },
    date: { type: String, required: true },
    time: { type: String },
    status: { type: String, enum: ['Pending', 'Confirmed', 'Cancelled'], default: 'Pending' },
    reason: { type: String }
}, {
    timestamps: true
});

const Appointment = mongoose.model('Appointment', appointmentSchema);
module.exports = Appointment;
