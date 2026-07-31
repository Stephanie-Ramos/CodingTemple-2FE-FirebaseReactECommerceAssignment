import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {},
});

export default cartSlice.reducer;

// contain reducers such as: 
// addToCart
// removeFromCart
// checkout
// session storage
// clearCart