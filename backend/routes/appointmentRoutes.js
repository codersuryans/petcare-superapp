const express = require('express');
const { getAppointments, bookAppointment, updateAppointmentStatus, cancelAppointment } = require('../controllers/appointmentController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/').get(protect, getAppointments).post(protect, bookAppointment);
router.route('/:id').delete(protect, cancelAppointment);
router.route('/:id/status').patch(protect, updateAppointmentStatus);

module.exports = router;
