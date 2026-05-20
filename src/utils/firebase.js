// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBUOzJgAoDy3jVfEHHFyXuYM0-RCHt5uZA",
  authDomain: "netflix-gpt-33014.firebaseapp.com",
  projectId: "netflix-gpt-33014",
  storageBucket: "netflix-gpt-33014.firebasestorage.app",
  messagingSenderId: "153010296527",
  appId: "1:153010296527:web:9c6818e77bb6fba38409ba",
  measurementId: "G-89JCEL8L56"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth =  getAuth();