import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";

import ShoppingCart from "../components/ShoppingCart";

function Cart() {

  const cart = useSelector(
    (state: RootState) => state.cart
  );

  console.log("Cart page state:", cart);

  return (
    <div className="container py-4">
      <h1 className="display-5 fw-bold mb-4 text-dark">
        Shopping Cart
      </h1>

      <ShoppingCart />
    </div>
  );
}

export default Cart;