const express = require('express');
const { registerUser, authUser, getUserProfile, updateUserProfile, getVets, registerVet, getUsers } = require('../controllers/authController');
const { protect, admin } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', authUser);
router.route('/profile').get(protect, getUserProfile).put(protect, updateUserProfile);
router.get('/vets', getVets);
router.post('/vets', protect, registerVet); // Adding protect for dashboard adding
router.put('/vets/:id', protect, admin, registerVet); // Admin only update
router.get('/users', protect, admin, getUsers);

module.exports = router;
