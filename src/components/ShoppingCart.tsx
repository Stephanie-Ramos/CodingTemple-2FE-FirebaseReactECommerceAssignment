import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { clearCart, removeFromCart, updateQuantity } from "../redux/cartSlice";
import type { RootState } from "../redux/store";

import { clearCartStorage } from "../utils/cartStorage";


function ShoppingCart() {

  const dispatch = useDispatch();

  const [checkoutMessage, setCheckoutMessage] = useState("");


  // Reads cart from Redux
  const cartItems = useSelector(
    (state: RootState) => state.cart
  );


  // Calculate total number of products
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );


  // Calculate total price
  const totalPrice = cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  // Create quantity handlers
  const increaseQuantity = (
    id: number,
    currentQuantity: number
  ) => {

    dispatch(
      updateQuantity({
        id,
        quantity: currentQuantity + 1,
      })
    );
  };


const decreaseQuantity = (
  id: number,
  currentQuantity: number
) => {

  if (currentQuantity === 1) {
    dispatch(removeFromCart(id));
    return;
  }

  dispatch(
    updateQuantity({
      id,
      quantity: currentQuantity - 1,
    })
  );
};

  // Checkout function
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
        {checkoutMessage && (
          <div className="alert alert-success mt-3">
            {checkoutMessage}
          </div>
        )}
      </div>
    );
  }


   return (
    <div className="container py-4 text-dark">
      <div className="row">

        {/* Cart Products */}
        <div className="col-lg-8">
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

                      onError={(e) => {
                        e.currentTarget.src =
                          "https://via.placeholder.com/180";
                      }}

                    />
                  </div>


                  {/* Product Details */}
                  <div className="col-md-8">
                    <h5 className="fw-bold">{item.title}</h5>

                    <p className="text-muted">{item.category}</p>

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


                    <p>Subtotal:{" "}
                      <strong>
                        ${(item.price * item.quantity).toFixed(2)}
                      </strong>
                    </p>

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
        <div className="col-lg-4">
          <div className="card shadow-sm p-4">
            <h4 className="fw-bold">Order Summary</h4>

            <hr />

            <p>Total Items:{" "}
              <strong>
                {totalItems}
              </strong>
            </p>


            <h5>Total Price:{" "}
              <strong>
                ${totalPrice.toFixed(2)}
              </strong>
            </h5>


            <button
              className="btn btn-success btn-lg mt-3"
              onClick={handleCheckout}
            >
              Checkout
            </button>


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