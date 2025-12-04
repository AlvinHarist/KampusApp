// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore'; 
import { getAuth } from 'firebase/auth';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAK1VThOqzUFLi7AmlnQddatRogzcUWTUw",
  authDomain: "pbp-firebase-c3d41.firebaseapp.com",
  projectId: "pbp-firebase-c3d41",
  storageBucket: "pbp-firebase-c3d41.firebasestorage.app",
  messagingSenderId: "166918320842",
  appId: "1:166918320842:web:8d5a8c3766cca19f023a33",
  measurementId: "G-2WHT18HTN9"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Ini kuncinya: kita export auth agar bisa dipakai di login.tsx
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});

// const analytics = getAnalytics(app); // <-- Matikan dulu ini juga
export const db = getFirestore(app);
export default app;