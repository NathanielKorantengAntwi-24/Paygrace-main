// src/firebase.js

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// PASTE YOUR UNIQUE CONFIGURATION HERE (Obtained from Firebase Console > Project Settings > Web App)
const firebaseConfig = {
  apiKey: "AIzaSyAzXlb5UJnPW3XqjwbG66rGPIzRfjApAkA",
  authDomain: "paygrace-905b3.firebaseapp.com",
  projectId: "paygrace-905b3",
  storageBucket: "paygrace-905b3.firebasestorage.app",
  messagingSenderId: "76536232819",
  appId: "1:76536232819:web:c628b342a0592cacf3a306",
  measurementId: "G-NVXX47C2KM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize and export the services we will use
export const auth = getAuth(app);
export const db = getFirestore(app);