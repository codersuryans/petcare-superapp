const { db } = require('../config/firebaseAdmin');

// @desc    Generate a simple report of store and vet details
// @route   GET /api/reports/generate
// @access  Private/Admin
const generateReport = async (req, res) => {
    try {
        const productsSnapshot = await db.collection('products').get();
        const vetsSnapshot = await db.collection('vets').get();

        const products = productsSnapshot.docs.map(doc => doc.data());
        const vets = vetsSnapshot.docs.map(doc => doc.data());

        const report = {
            title: "PetCare Super App - Inventory & Veterinary Report",
            date: new Date().toLocaleDateString(),
            inventory: products.map(p => ({
                name: p.name,
                category: p.category,
                price: `₹${p.price}`,
                stock: p.stock
            })),
            veterinary: vets.map(v => ({
                name: v.name,
                specialty: v.specialty,
                clinic: v.clinicName,
                contact: v.contact?.phone || 'N/A'
            }))
        };

        res.json(report);
    } catch (error) {
        console.error('Report Generation Error:', error);
        res.status(500).json({ message: 'Failed to generate report' });
    }
};

module.exports = { generateReport };
