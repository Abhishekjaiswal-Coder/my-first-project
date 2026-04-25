// Import the functions you need from the SDKs you need
import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDFNassgDTIPpTwxVv5Q42m4s1JllffMfo",
  authDomain: "prepwise-1abac.firebaseapp.com",
  projectId: "prepwise-1abac",
  storageBucket: "prepwise-1abac.firebasestorage.app",
  messagingSenderId: "1091446859138",
  appId: "1:1091446859138:web:d53bda2a2289fcd4bcdb9b",
  measurementId: "G-3MSM2YG40L"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
// const analytics = getAnalytics(app);

// delete kar dena check ke baab start
console.log("✅ FIREBASE INITIALIZED!"); // Ye line jaroor daalein
// delete kar dena check ke baab end

export const auth = getAuth(app);
export const db = getFirestore(app);