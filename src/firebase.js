// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAtv8WNcOuSIvlGtghrhQSevMFBZfXDmBI",
  authDomain: "prat-calender.firebaseapp.com",
  projectId: "prat-calender",
  storageBucket: "prat-calender.firebasestorage.app",
  messagingSenderId: "1071697733318",
  appId: "1:1071697733318:web:22c03bce08cc1fb2fb19c7",
  measurementId: "G-4YJ9MRF97W"
};

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
const analytics = getAnalytics(app);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

// Configure Google provider
googleProvider.setCustomParameters({
  prompt: 'select_account'
});

// Export the Auth instance and provider
export { auth, googleProvider };