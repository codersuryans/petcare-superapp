const express = require('express');
const router = express.Router();
const { db } = require('../config/firebaseAdmin');
const { protect } = require('../middleware/authMiddleware');

// Get all lost pets
router.get('/', async (req, res) => {
  try {
    const snapshot = await db.collection('lostPets').where('status', '==', 'lost').get();
    const lostPets = snapshot.docs.map(doc => ({ _id: doc.id, ...doc.data() }));
    res.json(lostPets);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Report a lost pet
router.post('/', protect, async (req, res) => {
  try {
    const { petName, type, breed, description, lastSeenLocation, photo, contactPhone } = req.body;
    const lostPetData = {
      user: req.user._id,
      petName, 
      type, 
      breed, 
      description, 
      lastSeenLocation, 
      photo: photo || '', 
      contactPhone,
      status: 'lost',
      createdAt: new Date()
    };
    const docRef = await db.collection('lostPets').add(lostPetData);
    res.status(201).json({ _id: docRef.id, ...lostPetData });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
