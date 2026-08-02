import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

import {
  doc,
  setDoc,
} from "firebase/firestore";

import { auth, db } from "./firebase";

// Register
export const registerUser = async (
  email: string,
  password: string
) => {
  const userCredential =
    await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

  // Create user document in Firestore
  await setDoc(doc(db, "users", userCredential.user.uid), {
    email,
    // can update profile information
    name: "",
    address: "",
    createdAt: new Date(),
  });

  return userCredential.user;
};

// Login
export const loginUser = async (
  email: string,
  password: string
) => {
  const userCredential =
    await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

  return userCredential.user;
};

// Logout
export const logoutUser = async () => {
  await signOut(auth);
};