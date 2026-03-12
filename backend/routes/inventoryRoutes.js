const express = require('express');
const router = express.Router();
const { db } = require('../config/firebaseAdmin');
const { protect, admin } = require('../middleware/authMiddleware');

// Get all products
router.get('/', async (req, res) => {
  try {
    const productsSnapshot = await db.collection('products').get();
    const products = productsSnapshot.docs.map(doc => ({ _id: doc.id, ...doc.data() }));
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update stock
router.put('/:id/stock', protect, async (req, res) => {
  try {
    const productRef = db.collection('products').doc(req.params.id);
    const productDoc = await productRef.get();
    
    if (!productDoc.exists) {
        return res.status(404).json({ message: 'Product not found' });
    }
    
    await productRef.update({ stock: req.body.stock });
    const updatedDoc = await productRef.get();
    
    res.json({ _id: updatedDoc.id, ...updatedDoc.data() });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update full product (Admin)
router.put('/:id', protect, admin, async (req, res) => {
  try {
    const productRef = db.collection('products').doc(req.params.id);
    const productDoc = await productRef.get();
    
    if (!productDoc.exists) {
        return res.status(404).json({ message: 'Product not found' });
    }
    
    const updates = req.body;
    delete updates._id;
    
    await productRef.update(updates);
    const updatedDoc = await productRef.get();
    
    res.json({ _id: updatedDoc.id, ...updatedDoc.data() });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
