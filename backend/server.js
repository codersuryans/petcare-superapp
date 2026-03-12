const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { db } = require('./config/firebaseAdmin');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// Request Logger
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`>>> [${new Date().toISOString()}] ${req.method} ${req.originalUrl} - ${res.statusCode} (${duration}ms)`);
  });
  next();
});

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/pets', require('./routes/petRoutes'));
app.use('/api/appointments', require('./routes/appointmentRoutes'));
app.use('/api/adoption', require('./routes/adoptionRoutes'));
app.use('/api/posts', require('./routes/communityRoutes'));
app.use('/api/lost', require('./routes/lostPetRoutes'));
app.use('/api/chatbot', require('./routes/aiRoutes'));
app.use('/api/inventory', require('./routes/inventoryRoutes'));
app.use('/api/reports', require('./routes/reportRoutes'));

// Test Route
app.get('/', (req, res) => {
  res.send('PetCare Super App API is running with Firestore...');
});

app.get('/api/ping', (req, res) => {
    res.json({ message: 'pong', timestamp: new Date(), db: 'firestore' });
});

// Firestore Seeding
const seedDB = async () => {
  try {
    const vetsSnapshot = await db.collection('vets').limit(1).get();
    if (vetsSnapshot.empty) {
      const vets = [
        { 
          name: 'Dr. Rajesh Sharma', 
          specialty: 'Senior Veterinarian', 
          clinicName: 'Happy Paws Clinic', 
          address: '45, MG Road, Bangalore', 
          contact: { phone: '9845012345' },
          rating: 4.8 
        },
        { 
          name: 'Dr. Priya Mani', 
          specialty: 'Surgery Specialist', 
          clinicName: 'Pet Wellness Center', 
          address: '12/A, Jubilee Hills, Hyderabad', 
          contact: { phone: '9123456789' },
          rating: 4.9 
        },
        { 
          name: 'Dr. Ankit Verma', 
          specialty: 'Pet Nutritionist', 
          clinicName: 'City Pet Care', 
          address: 'Shop No. 5, Powai, Mumbai', 
          contact: { phone: '8877665544' },
          rating: 4.7 
        }
      ];
      for (const vet of vets) {
        await db.collection('vets').add(vet);
      }
      console.log('Seeded initial Vets to Firestore');
    }

    const productsSnapshot = await db.collection('products').limit(1).get();
    if (productsSnapshot.empty) {
      const products = [
        { name: 'Premium Pedigree Dog Food 3kg', category: 'Food', price: 850, stock: 45, image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400' },
        { name: 'Drools Cat Litter 5L', category: 'Supplies', price: 450, stock: 12, image: 'https://images.unsplash.com/photo-1549466540-3eb8e77c7f3b?w=400' },
        { name: 'Durable Rope Chew Toy', category: 'Toys', price: 299, stock: 10, image: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=400' }
      ];
      for (const product of products) {
        await db.collection('products').add(product);
      }
      console.log('Seeded initial Products to Firestore');
    }

    const usersSnapshot = await db.collection('users').where('email', '==', 'rahul@petcare.in').limit(1).get();
    if (usersSnapshot.empty) {
      const bcrypt = require('bcryptjs');
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('password123', salt);
      const userRef = await db.collection('users').add({
        name: 'Rahul Kumar',
        email: 'rahul@petcare.in',
        password: hashedPassword,
        createdAt: new Date()
      });
      console.log('Seeded dummy User (Rahul) to Firestore');

      await db.collection('posts').add({
        userId: userRef.id,
        userName: 'Rahul Kumar',
        text: 'Took my Golden Retriever for a walk at Cubbon Park today! 🌳🐕 #PetLifeIndia', 
        image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400',
        createdAt: new Date()
      });
      console.log('Seeded initial Community Post to Firestore');
    }

    const adoptionSnapshot = await db.collection('adoptions').limit(1).get();
    if (adoptionSnapshot.empty) {
      const adoptions = [
        { 
          petName: 'Sheru', type: 'Dog', breed: 'Indie / Pariah', age: '2 years', 
          description: 'Very friendly and calm. Looking for a loving home in Bangalore.', 
          photo: 'https://images.unsplash.com/photo-1598133894008-61f7fdb8cc3a?w=400',
          status: 'available', createdAt: new Date() 
        },
        { 
          petName: 'Mano', type: 'Cat', breed: 'Domestic Shorthair', age: '6 months', 
          description: 'Playful kitten, vaccinated and dewormed.', 
          photo: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400',
          status: 'available', createdAt: new Date() 
        }
      ];
      for (const a of adoptions) await db.collection('adoptions').add(a);
      console.log('Seeded initial Adoptions to Firestore');
    }

    const lostSnapshot = await db.collection('lostPets').limit(1).get();
    if (lostSnapshot.empty) {
      const lostPets = [
        { 
          petName: 'Bruno', type: 'Dog', breed: 'Golden Retriever', 
          lastSeenLocation: 'HSR Layout, Sector 2, Bangalore', 
          description: 'Wearing a blue collar. Very friendly. Please help find him!', 
          contactPhone: '9876543210', photo: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400',
          status: 'lost', createdAt: new Date() 
        }
      ];
      for (const lp of lostPets) await db.collection('lostPets').add(lp);
      console.log('Seeded initial Lost Pets to Firestore');
    }
  } catch (err) {
    console.error('Firestore Seeding error:', err);
  }
};

seedDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
