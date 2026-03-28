import { Routes, Route } from "react-router-dom";

import Header from "./common/Header";

import Login from "./components/login/login";
import Signup from "./components/signup/signup";
import Products from "./components/products/product";
import ProductDetails from "./components/productDetails/productDetails";
import Order from "./components/order/order";
import AddProduct from "./components/admin/addProduct";

function App() {
  return (
    <div>
      {/* Navbar */}
      <Header />

      {/* Routes */}
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Main Pages */}
        <Route path="/" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/order/:id" element={<Order />} />

        {/* Admin */}
        <Route path="/add-product" element={<AddProduct />} />
      </Routes>
    </div>
  );
}

export default App;