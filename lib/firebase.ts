// Import the functions you need from the SDKs you need
import { initializeApp, getApps, FirebaseApp } from "firebase/app";
import { getAnalytics, Analytics } from "firebase/analytics";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAthv1370qTYTT0-LfjPy2q2DCg5GmMyaU",
  authDomain: "selvaviva-1632d.firebaseapp.com",
  projectId: "selvaviva-1632d",
  storageBucket: "selvaviva-1632d.firebasestorage.app",
  messagingSenderId: "24945496702",
  appId: "1:24945496702:web:14d0e3115b2616d3e77e2f",
  measurementId: "G-K8JQM0LC2Q"
};

// Initialize Firebase
let app: FirebaseApp;
if (getApps().length === 0) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}

// Initialize Analytics only on client side
let analytics: Analytics | null = null;
if (typeof window !== "undefined") {
  analytics = getAnalytics(app);
}

export { app, analytics };

