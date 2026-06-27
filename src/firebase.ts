import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCDxw2ErfJuYWcuFX5L1J3lmmQYHxB7zDg",
  authDomain: "taskassign-ec03c.firebaseapp.com",
  projectId: "taskassign-ec03c",
  storageBucket: "taskassign-ec03c.firebasestorage.app",
  messagingSenderId: "246900057426",
  appId: "1:246900057426:web:1fed3fba7ea197573d068b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);
