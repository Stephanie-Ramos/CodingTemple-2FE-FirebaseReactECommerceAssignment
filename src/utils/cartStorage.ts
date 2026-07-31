import type { Product } from "../types/Product";

interface CartItem extends Product {
  quantity: number;
}


export function saveCart(cart: CartItem[]) {
  sessionStorage.setItem(
    "cart",
    JSON.stringify(cart)
  );
}


export function getCart(): CartItem[] {

  const storedCart = sessionStorage.getItem("cart");

  if (!storedCart) {
    return [];
  }

  return JSON.parse(storedCart);
}


export function clearCartStorage() {
  sessionStorage.removeItem("cart");
}