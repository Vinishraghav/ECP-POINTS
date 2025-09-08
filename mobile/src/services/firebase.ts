import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

// TODO: Replace with your Firebase project config
const firebaseConfig = {
  apiKey: "AIzaSyAUulMqpDn1dpaVxJRpH-bhZCkFvTa7TLQ",
  authDomain: "eco-points-85e3c.firebaseapp.com",
  projectId: "eco-points-85e3c",
  storageBucket: "eco-points-85e3c.firebasestorage.app",
  messagingSenderId: "329792471389",
  appId: "1:329792471389:web:4bf1a1126f47d76a9a68b4",
  measurementId: "G-6YXFVV8N3G"
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
