// Import Firebase
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your Firebase config
const firebaseConfig = {
    apiKey: "AIzaSyArPxfg28qwto9g0y_NwMJ91KhuIgNhBs8",
    authDomain: "eduhub-e62b9.firebaseapp.com",
    projectId: "eduhub-e62b9",
    storageBucket: "eduhub-e62b9.appspot.com",
    messagingSenderId: "755149888703",
    appId: "1:755149888703:web:3b4a1f66b85fed362f3a0a",
    measurementId: "G-Q75B5X40K7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firebase Auth
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();