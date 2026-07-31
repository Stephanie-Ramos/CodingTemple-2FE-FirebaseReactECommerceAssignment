import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";

function Navbar() {
  const cartItems = useSelector(
    (state: RootState) => state.cart
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
      <div className="container">

        <Link
          className="navbar-brand fw-bold"
          to="/"
        >
          🛍 FakeStore
        </Link>

        <div className="ms-auto">

          <Link
            to="/"
            className="btn btn-outline-light me-2"
          >
            Home
          </Link>

          <Link
            to="/cart"
            className="btn btn-warning"
          >
            Cart
            <span className="badge bg-dark ms-2">
              {totalItems}
            </span>
          </Link>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;