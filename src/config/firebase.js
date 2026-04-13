import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBRKUqq_RxfrnescBFrrhG-KtaTwEG7jqg",
  authDomain: "parking-619cb.firebaseapp.com",
  projectId: "parking-619cb",
  storageBucket: "parking-619cb.firebasestorage.app",
  messagingSenderId: "970299630301",
  appId: "1:970299630301:web:1e8e28043acf4f2d66f134",
  measurementId: "G-P8K6PQL9Z2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Auth instance for use in LoginPage
export const auth = getAuth(app);