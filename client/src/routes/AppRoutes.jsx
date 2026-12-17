
import React from "react";
import { Routes, Route } from "react-router-dom";

// Public Pages
import Home from "../pages/Home";
import Products from "../pages/Products";
import ProductDetails from "../pages/ProductDetails";
import Cart from "../pages/Cart";
import Login from "../pages/Login";
import Register from "../pages/Register";

// Customer Pages
import Checkout from "../pages/Checkout";
import Profile from "../pages/Profile";
import MyOrders from "../pages/MyOrders";
import OrderDetails from "../pages/OrderDetails";

// Admin Pages
import AdminDashboard from "../pages/AdminDashboard";
import AddProduct from "../pages/AddProduct";
import ManageProducts from "../pages/ManageProducts";
import AllOrders from "../pages/AllOrders";

// Route Protection
import ProtectedRoute from "../components/ProtectedRoute";
import AdminRoute from "../components/AdminRoute";

function AppRoutes() {
  return (
    <Routes>
      {/* PUBLIC ROUTES */}
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />
      <Route path="/products/:category" element={<Products />} />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* CUSTOMER PROTECTED ROUTES */}
      <Route element={<ProtectedRoute />}>
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/my-orders" element={<MyOrders />} />
        <Route path="/order/:id" element={<OrderDetails />} />
      </Route>

      {/* ADMIN PROTECTED ROUTES */}
      <Route element={<AdminRoute />}>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/products" element={<ManageProducts />} />
        <Route path="/admin/products/add" element={<AddProduct />} />
        <Route path="/admin/orders" element={<AllOrders />} />
      </Route>

      {/* 404 PAGE */}
      <Route
        path="*"
        element={
          <div className="flex min-h-screen items-center justify-center">
            <h1 className="text-3xl font-bold text-red-500">
              404 - Page Not Found
            </h1>
          </div>
        }
      />
    </Routes>
  );
}

export default AppRoutes;
