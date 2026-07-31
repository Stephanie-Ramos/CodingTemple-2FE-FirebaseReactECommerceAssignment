import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "../types/Product";
import { getCart } from "../utils/cartStorage";

// CartItem interace
interface CartItem extends Product {
  // extend Product number with quantity
  quantity: number;
}

// Initial State
// The cart starts empty
const initialState: CartItem[] = getCart();

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {

    // addToCart
    // This recieves current cart, and product being added 
    addToCart: (state, action: PayloadAction<Product>) => {
      const existingProduct = state.find(
        (item) => item.id === action.payload.id
      );

      // If Product already exists, then add one more quantity
      if (existingProduct) {
        existingProduct.quantity += 1;
      } else {
        // Otherwise add new item to car
        state.push({
          ...action.payload,
          quantity: 1,
        });

      }
    },

    // removeFromCart
    // removes Product from cart by ID
    removeFromCart: (state, action) => {
      const updatedCart = state.filter(
        (item) => item.id !== action.payload
      );

      return updatedCart;
    },

    // clearCart
    clearCart: () => {
      sessionStorage.removeItem("cart");
      return [];
    },

    // updateQuantity
    updateQuantity: (state, action: PayloadAction<{ id: number; quantity: number }>) => {
      const item = state.find((product) => product.id === action.payload.id);

      if (item) {
        item.quantity = action.payload.quantity;
      }

      sessionStorage.setItem(
        "cart",
        JSON.stringify(state)
      );

    },
  },
});


export const {
  addToCart,
  removeFromCart,
  clearCart,
  updateQuantity,
} = cartSlice.actions;


export default cartSlice.reducer;

