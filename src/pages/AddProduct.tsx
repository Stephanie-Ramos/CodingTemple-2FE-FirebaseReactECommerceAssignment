import { useNavigate } from "react-router-dom";
import ProductForm from "../components/ProductForm";
import { createProduct } from "../services/api";
import type { Product } from "../types/Product";

function AddProduct() {
  const navigate = useNavigate();

  const handleSubmit = async (product: Omit<Product, "id">) => {
    try {
      await createProduct(product);
      navigate("/");
    } catch (error) {
      console.error("Error adding product:", error);
    }
  };

  return (
    <div className="container mt-4">
      <h1 className="text-dark">Add Product</h1>
      <ProductForm onSubmit={handleSubmit} />
    </div>
  );
}

export default AddProduct;