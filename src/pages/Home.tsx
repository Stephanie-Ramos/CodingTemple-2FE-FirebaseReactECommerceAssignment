import { useState } from "react";

import CategorySelect from "../components/CategorySelect";
import ProductList from "../components/ProductList";

function Home() {
  const [selectedCategory, setSelectedCategory] = useState("");

  return (
    <div className="container mt-5">
      <h1 className="mb-4 text-dark">FakeStore Products</h1>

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