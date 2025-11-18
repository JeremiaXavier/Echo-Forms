// src/firebase.js
// This file initializes Firebase services using environment variables.

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Retrieve Firebase configuration from environment variables (from .env file)
// Vite exposes environment variables prefixed with VITE_ on import.meta.env
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID // This is optional
};

// Use the app ID from environment variables for context
const appId = import.meta.env.VITE_FIREBASE_APP_ID || 'default-app-id';

// Initialize Firebase App and its services
let app;
let db;
let auth;
let storage;
let firebaseInitializationError = null; // To capture and report initialization errors

try {
  // Ensure essential config values are present before attempting initialization
  if (!firebaseConfig.apiKey || !firebaseConfig.projectId || !firebaseConfig.appId) {
    throw new Error("Missing essential Firebase environment variables. Please check your .env file in the project root.");
  }

  // Initialize the Firebase app instance
  app = initializeApp(firebaseConfig);

  // Get service instances
  db = getFirestore(app);
  auth = getAuth(app);
  storage = getStorage(app);


} catch (error) {
  // Capture any errors during initialization
  console.error("Error initializing Firebase services in src/firebase.js:", error);
  firebaseInitializationError = error; // Store the error
  // Set services to null to indicate that they failed to initialize
  app = null;
  db = null;
  auth = null;
  storage = null;
}

// Export the initialized services and the app ID.
export { app, db, auth, storage, appId, firebaseInitializationError };