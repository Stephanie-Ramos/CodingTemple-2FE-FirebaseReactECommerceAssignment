import { useState } from "react";
import type { Product } from "../types/Product";

type ProductFormProps = {
  initialValues?: Partial<Product>;
  onSubmit: (product: Omit<Product, "id">) => void;
};

function ProductForm({
  initialValues = {},
  onSubmit,
}: ProductFormProps) {
  const [title, setTitle] = useState(initialValues.title || "");
  const [price, setPrice] = useState(initialValues.price || 0);
  const [description, setDescription] = useState(
    initialValues.description || ""
  );
  const [category, setCategory] = useState(
    initialValues.category || ""
  );
  const [image, setImage] = useState(initialValues.image || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    onSubmit({
      title,
      price,
      description,
      category,
      image,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="container mt-4">

      <h2 className="text-dark">Product</h2>

      <input
        className="form-control mb-3"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        className="form-control mb-3"
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(Number(e.target.value))}
      />

      <input
        className="form-control mb-3"
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <input
        className="form-control mb-3"
        placeholder="Image URL"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />

      <textarea
        className="form-control mb-3"
        placeholder="Description"
        rows={4}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button className="btn btn-success">
        Save Product
      </button>

    </form>
  );
}

export default ProductForm;