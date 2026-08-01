import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebase/firebase";
import type { Product } from "../types/Product";

// Get all products
export const getProducts = async (): Promise<Product[]> => {
  const snapshot = await getDocs(collection(db, "products"));

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...(doc.data() as Omit<Product, "id">),
  }));
};


// Get all categories
export const getCategories = async (): Promise<string[]> => {
  const snapshot = await getDocs(collection(db, "products"));

  const categories = snapshot.docs.map(
    (doc) => doc.data().category as string
  );

  return [...new Set(categories)];
};


// Get products by category
export const getProductsByCategory = async (
  category: string
): Promise<Product[]> => {
  const q = query(
    collection(db, "products"),
    where("category", "==", category)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...(doc.data() as Omit<Product, "id">),
  }));
};