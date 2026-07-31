import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";

import ShoppingCart from "../components/ShoppingCart";

function Cart() {

  const cart = useSelector(
    (state: RootState) => state.cart
  );

  console.log("Cart page state:", cart);

  return (
    <div className="container mt-4">
      <h1 className="mb-4">
        Shopping Cart
      </h1>

      <ShoppingCart />

    </div>
  );
}

export default Cart;