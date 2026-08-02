import {
  addDoc,
  collection,
  getDocs,
  query,
  where,
  orderBy,
  Timestamp,
  doc,
  getDoc
} from "firebase/firestore";

import { db, auth} from "./firebase";

import type { Product } from "../types/Product";
import type { Order } from "../types/Order";

type CartItem = Product & {
  quantity: number;
};

// Create Order
export const createOrder = async (
  cartItems: CartItem[],
  totalPrice: number
): Promise<string> => {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("User is not logged in.");
  }

  const docRef = await addDoc(collection(db, "orders"), {
    userId: user.uid,
    createdAt: Timestamp.now(),
    totalPrice,
    products: cartItems,
  });
  return docRef.id;
};

// Get current user's orders
// only returns orders that belong to the currently logged in user
export const getOrders = async (): Promise<Order[]> => {
  const user = auth.currentUser;

  if (!user) {
    console.log("No logged in user");
    return [];
  }

  const q = query(
    collection(db, "orders"),
    where("userId", "==", user.uid),
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((docSnapshot) => ({
    id: docSnapshot.id,
    ...(docSnapshot.data() as Omit<Order, "id">),
  }));
};

// Get one order
export const getOrder = async (id: string): Promise<Order | null> => {
  const snapshot = await getDoc(doc(db, "orders", id));

  if (!snapshot.exists()) {
    return null;
  }

  return {
    id: snapshot.id,
    ...(snapshot.data() as Omit<Order, "id">),
  };
};