// useDispatch allows a component to send actions to the Redux store
import { useDispatch } from "react-redux";
// Imports the addToCart action from your Redux slice
// Redux sends the product to the addToCart reducer, which either:
// increases the quantity if the product is already in the cart, or
// adds a new product with a quantity of 1.
import { addToCart } from "../redux/cartSlice";
// The Product interface describes the structure of a product received from the FakeStore API
import type { Product } from "../types/Product";

// Define Props
type ProductCardProps = {
  product: Product;
};

// Component
function ProductCard({ product }: ProductCardProps) {
  // Redux Dispatch: This gives the component access to Redux 
  const dispatch = useDispatch();

  return (
    // Bootstrap Card
    <div className="card h-100">
      {/* Product Image */}
      <img
        // Image Source
        src={product.image}
        // Bootstrap Styling
        className="card-img-top p-3"
        // Accessibility
        alt={product.title}
        // Inline Styling
        style={{ height: "250px", objectFit: "contain" }}
        // Image Error Handling
        onError={(e) => {
          // Instead of showing a broken image icon, users see: Placeholder Image
          e.currentTarget.src = "https://via.placeholder.com/250";
        }}
      />

      {/* Card Body */}
      <div className="card-body d-flex flex-column">
        {/* Product Title */}
        <h5
          className="card-title"
          style={{ minHeight: "60px" }}
        >
          {/* Displays the product title */}
          {product.title}
        </h5>

        {/* Displays the product category */}
        <p>{product.category}</p>

        {/* Displays the description using Bootstrap's muted gray text */}
        <p className="text-muted">
          {/* Takes only the first 100 characters */}
          {product.description.substring(0, 100)}...
        </p>

        {/* Rating */}
        <p>
          ⭐ {product.rating.rate} ({product.rating.count} reviews)
        </p>

        {/* Price */}
        <h4 className="text-success fw-bold">
          ${product.price}
        </h4>

        {/* Add to Cart Button */}
        <button 
          className="btn btn-primary mt-auto"
          // Click Event
          onClick={() => 
            dispatch(addToCart(product))}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;

// This component is responsible for displaying one product in your store. 
// It receives a product from ProductList.tsx, displays its information, 
// and allows the user to add it to the shopping cart.
// The component has three main responsibilities:
// Display product information
// Handle missing product images
// Add products to the Redux shopping cart