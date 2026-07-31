// In this component, it stores the checkout success message
import { useState } from "react";
// useDispatch(): Allows the component to send actions to Redux
// useSelector(): Allows the component to read data from the Redux store
import { useDispatch, useSelector } from "react-redux";

// Import Redux Actions
// clearCart: Removes every product from the cart
// removeFromCart: Deletes one product
// updateQuantity: Changes a product's quantity.
import { clearCart, removeFromCart, updateQuantity } from "../redux/cartSlice";
// Imports the Redux state type
import type { RootState } from "../redux/store";
// Imports a helper function that removes the cart from sessionStorage
import { clearCartStorage } from "../utils/cartStorage";


// Component
function ShoppingCart() {
  // Redux Dispatch: Every Redux update starts here
  const dispatch = useDispatch();
  // Checkout Message State: React automatically updates the page
  const [checkoutMessage, setCheckoutMessage] = useState("");


  // Read Redux Cart
  const cartItems = useSelector(
    (state: RootState) => state.cart
  );


  // Calculate total number of products
  const totalItems = cartItems.reduce(
    // Loops through every cart item to add quantities together
    (total, item) => total + item.quantity,
    // Starts counting from zero
    0
  );


  // Calculate total price
  const totalPrice = cartItems.reduce(
    (total, item) =>
      // Calculates each product's subtotal.
      total + item.price * item.quantity,
    0
  );

  // Increase Quantity Function
  const increaseQuantity = (
    // Receives product id and current quantity
    id: number,
    currentQuantity: number
  ) => {
    // Sends an action to Redux.
    dispatch(
      // Calls your reducer
      updateQuantity({
        id,
        quantity: currentQuantity + 1,
      })
    );
  };

// Decrease Quantity
const decreaseQuantity = (
  id: number,
  currentQuantity: number
) => {

  if (currentQuantity === 1) {
    // Removes the product completely
    dispatch(removeFromCart(id));
    return;
  }

  dispatch(
    updateQuantity({
      id,
      // Otherwise
      quantity: currentQuantity - 1,
    })
  );
};

  // Checkout Function
  const handleCheckout = () => {

    // Clear Redux cart
    dispatch(clearCart());

    // Clear sessionStorage
    clearCartStorage();

    // Display success message
    setCheckoutMessage(
      "Checkout successful! Your cart has been cleared."
    );
  };


  // Empty cart display
  if (cartItems.length === 0) {

    return (
      <div>
        <h3>Your cart is empty.</h3>
        {/* Success Message */}
        {checkoutMessage && (
          <div className="alert alert-success mt-3">
            {checkoutMessage}
          </div>
        )}
      </div>
    );
  }


   return (
    // Container
    <div className="container py-4 text-dark">
      {/* Bootstrap Row */}
      <div className="row">

        {/* Cart Products on Left Side */}
        <div className="col-lg-8">
          {/* Loop Through Cart */}
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="card shadow-sm mb-4"
            >
              <div className="card-body">
                <div className="row align-items-center">


                  {/* Product Image */}
                  <div className="col-md-4 text-center">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="img-fluid"
                      style={{
                        height: "180px",
                        objectFit: "contain"
                      }}
                      // Image Fallback
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://via.placeholder.com/180";
                      }}

                    />
                  </div>


                  {/* Product Details */}
                  <div className="col-md-8">
                    {/* Product Title */}
                    <h5 className="fw-bold">{item.title}</h5>
                    {/* Category */}
                    <p className="text-muted">{item.category}</p>
                    {/* Price */}
                    <p>Price: ${item.price}</p>

                    {/* Quantity Controls */}
                    <div className="d-flex align-items-center gap-2 mb-3">
                      <strong>Quantity:</strong>

                      <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() =>
                          decreaseQuantity(
                            item.id,
                            item.quantity
                          )
                        }
                      >
                        -
                      </button>

                      <span>
                        {item.quantity}
                      </span>

                      <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() =>
                          increaseQuantity(
                            item.id,
                            item.quantity
                          )
                        }
                      >
                        +
                      </button>
                    </div>

                    {/* Subtotal */}
                    <p>Subtotal:{" "}
                      <strong>
                        ${(item.price * item.quantity).toFixed(2)}
                      </strong>
                    </p>
                    
                    {/* Remove Button */}
                    <button
                      className="btn btn-outline-danger"
                      onClick={() =>
                        dispatch(removeFromCart(item.id))
                      }
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>


        {/* Cart Summary */}
        {/* Right Column */}
        <div className="col-lg-4">
          {/* Summary Card */}
          <div className="card shadow-sm p-4">
            {/* Order Summary */}
            <h4 className="fw-bold">Order Summary</h4>

            {/* Horizontal Rule */}
            <hr />

            {/* Total Items */}
            <p>Total Items:{" "}
              <strong>
                {totalItems}
              </strong>
            </p>

            {/* Total Price */}
            <h5>Total Price:{" "}
              <strong>
                ${totalPrice.toFixed(2)}
              </strong>
            </h5>

            {/* Checkout Button */}
            <button
              className="btn btn-success btn-lg mt-3"
              onClick={handleCheckout}
            >
              Checkout
            </button>

            {/* Success Alert */}
            {checkoutMessage && (
              <div className="alert alert-success mt-3">
                {checkoutMessage}
              </div>

            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ShoppingCart;