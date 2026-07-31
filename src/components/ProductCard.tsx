import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import type { Product } from "../types/Product";

type ProductCardProps = {
  product: Product;
};

function ProductCard({ product }: ProductCardProps) {
  // This gives the component access to Redux 
  const dispatch = useDispatch();

  return (
    <div className="card h-100">
      <img
        src={product.image}
        className="card-img-top p-3"
        alt={product.title}
        style={{ height: "250px", objectFit: "contain" }}
        onError={(e) => {
          e.currentTarget.src = "https://via.placeholder.com/250";
        }}
      />

      <div className="card-body d-flex flex-column">
        <h5
          className="card-title"
          style={{ minHeight: "60px" }}
        >
          {product.title}
        </h5>

        <p>{product.category}</p>

        <p className="text-muted">
          {product.description.substring(0, 100)}...
        </p>

        <p>
          ⭐ {product.rating.rate} ({product.rating.count} reviews)
        </p>

        <h4 className="text-success fw-bold">
          ${product.price}
        </h4>

        <button 
          className="btn btn-primary mt-auto"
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