// Benefits: Faster navigation, Maintains React application state, Prevents full page reloads
import { Link } from "react-router-dom";
// useSelector allows a React component to read data from the Redux store
import { useSelector } from "react-redux";
// Imports the TypeScript type describing your Redux state
import type { RootState } from "../redux/store";

import { logoutUser } from "../firebase/authService";

// Navbar Component
// This component can be reused anywhere in your application
function Navbar() {
  // Reading Cart Data From Redux: Calls Redux and retrieves data from the store
  const cartItems = useSelector(
    // state: Represents the entire Redux store
    // RootState: The state has this structure
    // state.cart: Gets only the cart portion.
    (state: RootState) => state.cart
  );

  // reduce() loops through the cart array and calculates one final value
  const totalItems = cartItems.reduce(
    // Reduce callback
    // total: is the running total
    // item: is the current product
    (total, item) => total + item.quantity,
    // is the starting value.
    0
  );

  // logoutUser() logs out the user
  const handleLogout = async () => {
    try {
      await logoutUser();
      alert("Logged out successfully.");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    // Navigation Element
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
      <div className="container">

        {/* Brand Link: Creates the store logo/name */}
        <Link
          className="navbar-brand fw-bold"
          to="/"
        >
          🛍 FakeStore
        </Link>

        {/* Navigation Buttons Container */}
        {/* It pushes the buttons to the right */}
        <div className="ms-auto">

          {/* Home Button */}
          <Link
            to="/"
            className="btn btn-outline-light me-2"
          >
            Home
          </Link>

          {/* Cart Button */}
          <Link
            to="/cart"
            className="btn btn-warning"
          >
            Cart
            {/* Badge */}
            <span className="badge bg-dark ms-2">
              {/* Displays the calculated cart count */}
              {totalItems}
            </span>
          </Link>

          {/* Logout Button */}
          <button
            className="btn btn-outline-danger ms-2"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;