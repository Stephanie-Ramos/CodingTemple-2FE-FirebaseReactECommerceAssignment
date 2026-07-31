import { useQuery } from "@tanstack/react-query";

import { getProducts, getProductsByCategory, } from "../services/api";
import ProductCard from "./ProductCard";

type ProductListProps = {
  selectedCategory: string;
};



function ProductList({
  selectedCategory,
}: ProductListProps) {
  const {
    data: products,
    isLoading,
    error,
  } = useQuery({
    // When the category changes, so does the queryKey
    queryKey: ["products", selectedCategory],
    // If no category is selected, fetch all products. Otherwise, fetch only the selected category
    queryFn: () =>
      selectedCategory
        ? getProductsByCategory(selectedCategory)
        : getProducts(),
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
        <div key={product.id} className="col-sm-6 col-md-4 col-lg-3">
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
}

export default ProductList;