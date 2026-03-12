const express = require('express');
const { getPets, addPet, updatePet, getPetById, deletePet } = require('../controllers/petController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/').get(protect, getPets).post(protect, addPet);
router.route('/:id').get(protect, getPetById).put(protect, updatePet).delete(protect, deletePet);

module.exports = router;
