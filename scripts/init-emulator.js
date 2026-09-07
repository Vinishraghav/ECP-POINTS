const { initializeApp } = require('firebase/app');
const { getFirestore, doc, setDoc, collection, addDoc } = require('firebase/firestore');
const { getAuth, createUserWithEmailAndPassword } = require('firebase/auth');

// Initialize Firebase with emulator settings
const firebaseConfig = {
  apiKey: "emulator-api-key",
  projectId: "demo-eco-points",
  authDomain: "demo-eco-points.firebaseapp.com"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

// Connect to emulators
const EMULATORS_STARTED = 'EMULATORS_STARTED';
if (!global[EMULATORS_STARTED]) {
  global[EMULATORS_STARTED] = true;
  process.env.FIRESTORE_EMULATOR_HOST = 'localhost:8080';
  process.env.FIREBASE_AUTH_EMULATOR_HOST = 'localhost:9099';
}

async function initializeTestData() {
  try {
    console.log('Initializing test data...');
    
    // Create a test user
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      'test@example.com',
      'password123'
    );
    
    const user = userCredential.user;
    console.log('Created test user:', user.uid);
    
    // Create user document
    await setDoc(doc(db, 'users', user.uid), {
      email: 'test@example.com',
      displayName: 'Test User',
      points: 100,
      streakCount: 3,
      lastLoginDate: new Date(Date.now() - 86400000), // Yesterday
      badges: ['eco_beginner'],
      lessonsCompleted: ['waste_segregation_1'],
      createdAt: new Date(),
      updatedAt: new Date()
    });
    
    // Add some test lessons
    const lessons = [
      {
        id: 'waste_segregation_1',
        title: 'Waste Segregation Basics',
        description: 'Learn the fundamentals of waste segregation',
        points: 20,
        duration: 10, // minutes
        difficulty: 'beginner',
        category: 'waste_management',
        content: '...',
        createdAt: new Date()
      },
      {
        id: 'tree_planting_1',
        title: 'Tree Planting Guide',
        description: 'How to plant and care for trees',
        points: 30,
        duration: 15,
        difficulty: 'beginner',
        category: 'tree_planting',
        content: '...',
        createdAt: new Date()
      }
    ];
    
    for (const lesson of lessons) {
      await setDoc(doc(db, 'lessons', lesson.id), lesson);
    }
    
    // Add some badges
    const badges = [
      {
        id: 'eco_beginner',
        name: 'Eco Beginner',
        description: 'Complete your first eco-friendly action',
        icon: '🌱',
        pointsRequired: 0
      },
      {
        id: 'waste_warrior',
        name: 'Waste Warrior',
        description: 'Complete 5 waste management lessons',
        icon: '♻️',
        pointsRequired: 100
      }
    ];
    
    for (const badge of badges) {
      await setDoc(doc(db, 'badges', badge.id), badge);
    }
    
    console.log('Test data initialized successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error initializing test data:', error);
    process.exit(1);
  }
}

initializeTestData();
