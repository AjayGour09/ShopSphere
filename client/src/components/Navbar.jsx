
import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { totalItems } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const navClass = ({ isActive }) =>
    `font-medium transition hover:text-orange-500 ${
      isActive ? "text-orange-500" : "text-gray-700"
    }`;

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4">

        {/* LOGO */}
        <Link to="/" className="text-2xl font-extrabold">
          Shop<span className="text-orange-500">Sphere</span>
        </Link>

        {/* NAVIGATION LINKS */}
        <div className="hidden items-center gap-6 md:flex">

          <NavLink to="/" end className={navClass}>
            Home
          </NavLink>

          <NavLink to="/products" className={navClass}>
            Products
          </NavLink>

          <a
            href="/#categories"
            className="font-medium text-gray-700 transition hover:text-orange-500"
          >
            Categories
          </a>

          {/* ADMIN DASHBOARD LINK */}
          {user?.role === "admin" && (
            <NavLink to="/admin" className={navClass}>
              Admin Dashboard
            </NavLink>
          )}

        </div>

        {/* RIGHT SIDE LINKS */}
        <div className="flex flex-wrap items-center gap-3">

          <Link
            to="/cart"
            className="font-semibold text-gray-800 hover:text-orange-500"
          >
            Cart ({totalItems})
          </Link>

          {user ? (
            <>
              <Link
                to="/profile"
                className="font-medium text-gray-700 hover:text-orange-500"
              >
                Profile
              </Link>

              <Link
                to="/my-orders"
                className="font-medium text-gray-700 hover:text-orange-500"
              >
                My Orders
              </Link>

              <span className="hidden font-medium text-gray-700 lg:inline">
                Hi, {user.name}
              </span>

              <button
                onClick={handleLogout}
                className="rounded-lg bg-red-500 px-4 py-2 font-semibold text-white transition hover:bg-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-lg border border-gray-900 px-4 py-2 font-medium text-gray-900 hover:bg-gray-100"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="rounded-lg bg-orange-500 px-4 py-2 font-semibold text-white transition hover:bg-orange-600"
              >
                Register
              </Link>
            </>
          )}

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
