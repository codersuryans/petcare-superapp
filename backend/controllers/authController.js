const { db } = require('../config/firebaseAdmin');
const generateToken = require('../config/generateToken');
const bcrypt = require('bcryptjs');

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        
        const userExists = await db.collection('users').where('email', '==', email).get();
        if (!userExists.empty) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const userRef = await db.collection('users').add({
            name,
            email,
            password: hashedPassword,
            createdAt: new Date()
        });

        res.status(201).json({
            _id: userRef.id,
            name,
            email,
            token: generateToken(userRef.id),
        });
    } catch (err) {
        console.error('Registration Error:', err);
        res.status(500).json({ message: 'Registration failed: ' + err.message });
    }
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const authUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const userSnapshot = await db.collection('users').where('email', '==', email).limit(1).get();
        
        if (userSnapshot.empty) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        const userDoc = userSnapshot.docs[0];
        const user = userDoc.data();

        const isMatch = await bcrypt.compare(password, user.password);

        if (isMatch) {
            res.json({
                _id: userDoc.id,
                name: user.name,
                email: user.email,
                token: generateToken(userDoc.id),
            });
        } else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (err) {
        console.error('Login Error:', err);
        res.status(500).json({ message: 'Login failed: ' + err.message });
    }
};

// @desc    Get user profile
// @route   GET /api/auth/profile
// @access  Private
const getUserProfile = async (req, res) => {
    try {
        const userDoc = await db.collection('users').doc(req.user._id).get();

        if (userDoc.exists) {
            const user = userDoc.data();
            res.json({
                _id: userDoc.id,
                name: user.name,
                email: user.email,
                profilePic: user.profilePic,
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (err) {
        res.status(500).json({ message: 'Failed to get profile' });
    }
};

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
const updateUserProfile = async (req, res) => {
    try {
        const userRef = db.collection('users').doc(req.user._id);
        const userDoc = await userRef.get();

        if (userDoc.exists) {
            const updates = {};
            if (req.body.name) updates.name = req.body.name;
            if (req.body.email) updates.email = req.body.email;
            if (req.body.profilePic) updates.profilePic = req.body.profilePic;
            
            if (req.body.password) {
                const salt = await bcrypt.genSalt(10);
                updates.password = await bcrypt.hash(req.body.password, salt);
            }

            await userRef.update(updates);
            const updatedDoc = await userRef.get();
            const updatedUser = updatedDoc.data();

            res.json({
                _id: updatedDoc.id,
                name: updatedUser.name,
                email: updatedUser.email,
                profilePic: updatedUser.profilePic,
                token: generateToken(updatedDoc.id),
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (err) {
        console.error('Update Profile Error:', err);
        res.status(500).json({ message: 'Update failed' });
    }
};

// @desc    Get all vets
// @route   GET /api/auth/vets
// @access  Public
const getVets = async (req, res) => {
    try {
        const vetsSnapshot = await db.collection('vets').get();
        const vets = vetsSnapshot.docs.map(doc => ({ _id: doc.id, ...doc.data() }));
        res.json(vets);
    } catch (err) {
        res.status(500).json({ message: 'Failed to get vets' });
    }
};

// @desc    Register as a vet
// @route   POST /api/auth/vets
// @access  Private
const registerVet = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, specialty, clinicName, address, phone } = req.body;
        const vetData = {
            name,
            specialty,
            clinicName,
            address,
            contact: { phone },
            updatedAt: new Date()
        };

        if (id) {
            const vetRef = db.collection('vets').doc(id);
            await vetRef.update(vetData);
            const doc = await vetRef.get();
            return res.json({ _id: doc.id, ...doc.data() });
        } else {
            vetData.createdAt = new Date();
            const vetRef = await db.collection('vets').add(vetData);
            res.status(201).json({ _id: vetRef.id, ...vetData });
        }
    } catch (error) {
        console.error('Register/Update Vet Error:', error);
        res.status(500).json({ message: 'Failed to process vet data', error: error.message });
    }
};

// @desc    Get all users (for stats)
// @route   GET /api/auth/users
// @access  Private/Admin
const getUsers = async (req, res) => {
    try {
        const usersSnapshot = await db.collection('users').get();
        const users = usersSnapshot.docs.map(doc => ({ _id: doc.id, ...doc.data() }));
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: 'Failed to get users' });
    }
};

module.exports = { registerUser, authUser, getUserProfile, updateUserProfile, getVets, registerVet, getUsers };
