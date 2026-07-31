import ProductList from "../components/ProductList";

function Home() {
  return (
    <div className="container mt-5">
      <h1 className="mb-4">FakeStore Products</h1>
      
      <ProductList />
    </div>
  );
}

export default Home;