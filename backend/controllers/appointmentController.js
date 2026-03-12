const { db } = require('../config/firebaseAdmin');

// @desc    Get all user's appointments
// @route   GET /api/appointments
// @access  Private
const getAppointments = async (req, res) => {
    try {
        const snapshot = await db.collection('appointments').where('user', '==', req.user._id).get();
        const appointments = snapshot.docs.map(doc => ({ _id: doc.id, ...doc.data() }));
        res.json(appointments);
    } catch (err) {
        res.status(500).json({ message: 'Failed to get appointments' });
    }
};

// @desc    Book a new appointment
// @route   POST /api/appointments
// @access  Private
const bookAppointment = async (req, res) => {
    try {
        const { pet, vet, vetName, clinicName, date, time, reason } = req.body;

        const appointmentData = {
            user: req.user._id,
            pet,
            vet,
            vetName,
            clinicName,
            date,
            time,
            reason,
            status: 'pending',
            createdAt: new Date()
        };

        const docRef = await db.collection('appointments').add(appointmentData);
        res.status(201).json({ _id: docRef.id, ...appointmentData });
    } catch (err) {
        res.status(500).json({ message: 'Failed to book appointment' });
    }
};

// @desc    Update appointment status
// @route   PATCH /api/appointments/:id/status
// @access  Private
const updateAppointmentStatus = async (req, res) => {
    try {
        const docRef = db.collection('appointments').doc(req.params.id);
        const doc = await docRef.get();

        if (doc.exists) {
            const appointment = doc.data();
            if (appointment.user !== req.user._id) {
                return res.status(401).json({ message: 'Not authorized' });
            }
            
            await docRef.update({ status: req.body.status || appointment.status });
            const updated = await docRef.get();
            res.json({ _id: updated.id, ...updated.data() });
        } else {
            res.status(404).json({ message: 'Appointment not found' });
        }
    } catch (err) {
        res.status(500).json({ message: 'Failed to update appointment' });
    }
};

// @desc    Cancel appointment
// @route   DELETE /api/appointments/:id
// @access  Private
const cancelAppointment = async (req, res) => {
    try {
        const docRef = db.collection('appointments').doc(req.params.id);
        const doc = await docRef.get();

        if (doc.exists) {
            const appointment = doc.data();
            if (appointment.user !== req.user._id) {
                return res.status(401).json({ message: 'Not authorized' });
            }
            await docRef.delete();
            res.json({ message: 'Appointment cancelled' });
        } else {
            res.status(404).json({ message: 'Appointment not found' });
        }
    } catch (err) {
        res.status(500).json({ message: 'Failed to cancel appointment' });
    }
};

module.exports = { getAppointments, bookAppointment, updateAppointmentStatus, cancelAppointment };
