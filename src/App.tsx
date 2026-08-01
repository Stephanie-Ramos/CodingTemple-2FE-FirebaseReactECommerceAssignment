// These three components work together:
// BrowserRouter: Enables routing for your application.
// Routes: Holds all of your routes.
// Route: Defines a single URL and the component it should render.
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Navbar from "./components/Navbar";

import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        {/* React renders the Home component */}
        <Route path="/" element={<Home />} />
        {/* React renders the Cart component. */}
        <Route path="/cart" element={<Cart />} />
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="/edit-product/:id" element={<EditProduct />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

// App.tsx is responsible for defining your application's routes