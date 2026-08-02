import { FirebaseError } from "firebase/app";
import { deleteUser } from "firebase/auth";
import {
  doc,
  getDoc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";

import { auth, db } from "./firebase";

// Read user profile
export const getUserProfile = async (uid: string) => {
  const userRef = doc(db, "users", uid);
  const snapshot = await getDoc(userRef);

  if (!snapshot.exists()) {
    return null;
  }

  return snapshot.data();
};

// Update profile
export const updateUserProfile = async (
  uid: string,
  data: {
    name: string;
    address: string;
  }
) => {
  const userRef = doc(db, "users", uid);

  await updateDoc(userRef, data);
};

// Delete account
export const deleteUserAccount = async () => {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("No authenticated user.");
  }

  try {
    // Delete the Firestore document first
    await deleteDoc(doc(db, "users", user.uid));

    // Then delete the Authentication account
    await deleteUser(user);
  } catch (error) {
    if (error instanceof FirebaseError) {
      console.error("Firebase Error:", error.code, error.message);
      throw error;
    }

    throw error;
  }
};