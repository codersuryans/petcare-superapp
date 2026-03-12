const { db } = require('../config/firebaseAdmin');

// @desc    Get all user's pets
// @route   GET /api/pets
// @access  Private
const getPets = async (req, res) => {
    try {
        const petsSnapshot = await db.collection('pets').where('owner', '==', req.user._id).get();
        const pets = petsSnapshot.docs.map(doc => ({ _id: doc.id, ...doc.data() }));
        res.json(pets);
    } catch (err) {
        console.error('Get Pets Error:', err);
        res.status(500).json({ message: 'Failed to get pets' });
    }
};

// @desc    Add a new pet
// @route   POST /api/pets
// @access  Private
const addPet = async (req, res) => {
    try {
        const { name, type, breed, age, weight, microchipId, image, vaccinations } = req.body;

        const petData = {
            owner: req.user._id,
            name,
            type,
            breed,
            age,
            weight,
            microchipId,
            image,
            vaccinations: vaccinations || [],
            createdAt: new Date()
        };

        const petRef = await db.collection('pets').add(petData);
        res.status(201).json({ _id: petRef.id, ...petData });
    } catch (error) {
        console.error('Add Pet Error:', error);
        res.status(500).json({ message: 'Failed to add pet', error: error.message });
    }
};

// @desc    Update pet details
// @route   PUT /api/pets/:id
// @access  Private
const updatePet = async (req, res) => {
    try {
        const petRef = db.collection('pets').doc(req.params.id);
        const petDoc = await petRef.get();

        if (petDoc.exists) {
            const pet = petDoc.data();
            if (pet.owner !== req.user._id) {
                return res.status(401).json({ message: 'Not authorized' });
            }

            const updates = req.body;
            delete updates._id; // Ensure we don't try to update the ID
            
            await petRef.update(updates);
            const updatedDoc = await petRef.get();
            res.json({ _id: updatedDoc.id, ...updatedDoc.data() });
        } else {
            res.status(404).json({ message: 'Pet not found' });
        }
    } catch (err) {
        res.status(500).json({ message: 'Failed to update pet' });
    }
};

// @desc    Get pet by ID
// @route   GET /api/pets/:id
// @access  Private
const getPetById = async (req, res) => {
    try {
        const petDoc = await db.collection('pets').doc(req.params.id).get();

        if (petDoc.exists) {
            const pet = petDoc.data();
            if (pet.owner !== req.user._id) {
                return res.status(401).json({ message: 'Not authorized' });
            }
            res.json({ _id: petDoc.id, ...pet });
        } else {
            res.status(404).json({ message: 'Pet not found' });
        }
    } catch (err) {
        res.status(500).json({ message: 'Failed to get pet' });
    }
};

// @desc    Delete pet
// @route   DELETE /api/pets/:id
// @access  Private
const deletePet = async (req, res) => {
    try {
        const petRef = db.collection('pets').doc(req.params.id);
        const petDoc = await petRef.get();

        if (petDoc.exists) {
            const pet = petDoc.data();
            if (pet.owner !== req.user._id) {
                return res.status(401).json({ message: 'Not authorized' });
            }
            await petRef.delete();
            res.json({ message: 'Pet removed' });
        } else {
            res.status(404).json({ message: 'Pet not found' });
        }
    } catch (err) {
        res.status(500).json({ message: 'Failed to delete pet' });
    }
};

module.exports = { getPets, addPet, updatePet, getPetById, deletePet };
