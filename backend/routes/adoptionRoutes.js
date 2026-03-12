const express = require('express');
const router = express.Router();
const { db } = require('../config/firebaseAdmin');
const { protect } = require('../middleware/authMiddleware');

// Get all available adoptions
router.get('/', async (req, res) => {
  try {
    const snapshot = await db.collection('adoptions').where('status', '==', 'available').get();
    const adoptions = snapshot.docs.map(doc => ({ _id: doc.id, ...doc.data() }));
    res.json(adoptions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// List pet for adoption
router.post('/', protect, async (req, res) => {
  try {
    const { petName, type, breed, age, description, photo } = req.body;
    const adoptionData = {
      listedBy: req.user._id,
      petName, 
      type, 
      breed, 
      age, 
      description, 
      photo: photo || '',
      status: 'available',
      createdAt: new Date()
    };
    const docRef = await db.collection('adoptions').add(adoptionData);
    res.status(201).json({ _id: docRef.id, ...adoptionData });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
