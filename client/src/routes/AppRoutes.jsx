
import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home.jsx";
// import Products from "../pages/Products";
// import ProductDetails from "../pages/ProductDetails";
// import Cart from "../pages/Cart";
// import Login from "../pages/Login";
// import Register from "../pages/Register";
// import Checkout from "../pages/Checkout";
// import MyOrders from "../pages/MyOrders";
// import AdminDashboard from "../pages/AdminDashboard";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      {/* <Route path="/products" element={<Products />} />
      <Route path="/products/:id" element={<ProductDetails />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/my-orders" element={<MyOrders />} />
      <Route path="/admin" element={<AdminDashboard />} /> */}
    </Routes>
  );
}

export default AppRoutes;
