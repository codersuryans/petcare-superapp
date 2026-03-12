const mongoose = require('mongoose');

const petSchema = mongoose.Schema({
    owner: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    name: { type: String, required: true },
    type: { type: String, required: true },
    breed: { type: String },
    age: { type: String },
    weight: { type: String },
    microchipId: { type: String },
    image: { type: String },
    vaccinations: [{
        name: { type: String },
        date: { type: String },
        nextDueDate: { type: String },
        status: { type: String }
    }]
}, {
    timestamps: true
});

const Pet = mongoose.model('Pet', petSchema);
module.exports = Pet;
