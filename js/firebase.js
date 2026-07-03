// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyBbNg7nr-KO18HhBsSWBQ_8XpOt1vrQynk",
  authDomain: "c-mart-contest-hub.firebaseapp.com",
  projectId: "c-mart-contest-hub",
  storageBucket: "c-mart-contest-hub.firebasestorage.app",
  messagingSenderId: "310292015985",
  appId: "1:310292015985:web:99d4ebd9168abac1a964d0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
const db = getFirestore(app);

// Export Firestore
export { db };