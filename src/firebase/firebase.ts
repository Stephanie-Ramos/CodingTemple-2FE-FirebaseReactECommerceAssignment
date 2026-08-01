import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBfdmGyuO97enTb0FMpVKCkxfdk7uKNJ-c",
  authDomain: "fir-ecommerce-63f3a.firebaseapp.com",
  projectId: "fir-ecommerce-63f3a",
  storageBucket: "fir-ecommerce-63f3a.firebasestorage.app",
  messagingSenderId: "587792523504",
  appId: "1:587792523504:web:d09862a613e684ded16235",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
