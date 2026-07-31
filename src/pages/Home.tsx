import { useState } from "react";
import { useSelector } from "react-redux";

import type { RootState } from "../redux/store";

import CategorySelect from "../components/CategorySelect";
import ProductList from "../components/ProductList";

import { Link } from "react-router-dom";


function Home() {
  const [selectedCategory, setSelectedCategory] = useState("");

  const cart = useSelector((state: RootState) => state.cart);
  console.log("Home cart:", cart);

  return (
    <div className="container mt-5">
      <h1 className="display-4 fw-bold text-center mb-4 text-dark">
        FakeStore Products
      </h1>

      <p className="text-center text-muted mb-5">
        Browse products and add them to your shopping cart.
      </p>

      <CategorySelect
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      <ProductList selectedCategory={selectedCategory} />
    </div>
  );
}

export default Home;

// The Home page will keep track of the selected category and 
// pass it to the other components