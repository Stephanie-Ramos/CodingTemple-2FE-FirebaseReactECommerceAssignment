import { useQuery } from "@tanstack/react-query";

import { getProducts } from "../services/api";
import ProductCard from "./ProductCard";

function ProductList() {
  const {
    data: products,
    isLoading,
    error,
  } = useQuery({
    // This is the unique name React Query uses to cache the data
    queryKey: ["products"],
    // This tells React Query which function to call to fetch the data
    queryFn: getProducts,
  });

  if (isLoading) {
    return <h2>Loading products...</h2>;
  }

  if (error) {
    return <h2>Error loading products.</h2>;
  }

  return (
    <div className="row g-4">
      {products?.map((product) => (
        <div key={product.id} className="col-md-4 col-lg-3">
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
}

export default ProductList;