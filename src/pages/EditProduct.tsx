import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import ProductForm from "../components/ProductForm";
import type { Product } from "../types/Product";

import { getProduct, updateProduct } from "../services/api";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    const loadProduct = async () => {
      if (!id) return;

      const data = await getProduct(id);

      if (data) {
        setProduct(data);
      }
    };

    loadProduct();
  }, [id]);

  const handleSubmit = async (
    updatedProduct: Omit<Product, "id">
  ) => {
    if (!id) return;

    await updateProduct(id, updatedProduct);

    navigate("/");
  };

  if (!product) {
    return <p className="container mt-4">Loading...</p>;
  }

  return (
    <div className="container mt-4">
      <h1 className="text-dark">Edit Product</h1>

      <ProductForm
        initialValues={product}
        onSubmit={handleSubmit}
      />
    </div>
  );
}

export default EditProduct;