import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { totalItems } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const navClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-semibold transition duration-200 ${
      isActive
        ? "bg-orange-50 text-orange-500"
        : "text-gray-700 hover:bg-gray-50 hover:text-orange-500"
    }`;

  const handleLogout = async () => {
    try {
      await logout();
      closeMenu();
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur-md">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">

        {/* LOGO */}
        <Link
          to="/"
          onClick={closeMenu}
          className="shrink-0 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl"
        >
          Shop<span className="text-orange-500">Sphere</span>
          <span className="ml-1 text-orange-500">.</span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-2 lg:flex">

          <NavLink to="/" end className={navClass}>
            Home
          </NavLink>

          <NavLink to="/products" className={navClass}>
            Products
          </NavLink>

          <Link
            to="/#categories"
            className="rounded-lg px-3 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 hover:text-orange-500"
          >
            Categories
          </Link>

          {user?.role === "admin" && (
            <NavLink to="/admin" className={navClass}>
              Admin Dashboard
            </NavLink>
          )}

        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-3">

          {/* CART */}
          <Link
            to="/cart"
            className="relative flex items-center gap-2 rounded-full border border-gray-200 px-3 py-2 text-sm font-semibold text-gray-800 transition hover:border-orange-300 hover:text-orange-500 sm:px-4"
          >
            <span className="text-lg">🛍️</span>
            <span className="hidden sm:inline">Cart</span>

            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1 text-xs font-bold text-white">
              {totalItems}
            </span>
          </Link>

          {/* DESKTOP AUTH LINKS */}
          <div className="hidden items-center gap-3 lg:flex">

            {user ? (
              <>
                <span className="max-w-28 truncate text-sm font-semibold text-gray-700">
                  Hi, {user.name}
                </span>

                <Link
                  to="/profile"
                  className="text-sm font-semibold text-gray-700 transition hover:text-orange-500"
                >
                  Profile
                </Link>

                <Link
                  to="/my-orders"
                  className="text-sm font-semibold text-gray-700 transition hover:text-orange-500"
                >
                  My Orders
                </Link>

                <button
                  onClick={handleLogout}
                  className="rounded-lg bg-red-50 px-4 py-2 text-sm font-bold text-red-500 transition hover:bg-red-500 hover:text-white"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-lg px-4 py-2 text-sm font-bold text-gray-800 transition hover:bg-gray-100"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-orange-600 hover:shadow-md"
                >
                  Register
                </Link>
              </>
            )}

          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-2xl text-gray-800 transition hover:bg-gray-100 lg:hidden"
          >
            {menuOpen ? "✕" : "☰"}
          </button>

        </div>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="border-t border-gray-100 bg-white px-4 py-4 shadow-lg lg:hidden">

          <div className="flex flex-col gap-2">

            <NavLink
              to="/"
              end
              onClick={closeMenu}
              className={navClass}
            >
              Home
            </NavLink>

            <NavLink
              to="/products"
              onClick={closeMenu}
              className={navClass}
            >
              Products
            </NavLink>

            <Link
              to="/#categories"
              onClick={closeMenu}
              className="rounded-lg px-3 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 hover:text-orange-500"
            >
              Categories
            </Link>

            {user?.role === "admin" && (
              <NavLink
                to="/admin"
                onClick={closeMenu}
                className={navClass}
              >
                Admin Dashboard
              </NavLink>
            )}

            <div className="my-2 border-t border-gray-100" />

            {user ? (
              <>
                <div className="rounded-lg bg-orange-50 px-3 py-3">
                  <p className="text-xs font-medium text-gray-500">
                    Logged in as
                  </p>

                  <p className="mt-1 font-bold text-gray-900">
                    {user.name}
                  </p>
                </div>

                <Link
                  to="/profile"
                  onClick={closeMenu}
                  className="rounded-lg px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-orange-500"
                >
                  My Profile
                </Link>

                <Link
                  to="/my-orders"
                  onClick={closeMenu}
                  className="rounded-lg px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-orange-500"
                >
                  My Orders
                </Link>

                <button
                  onClick={handleLogout}
                  className="mt-1 rounded-lg bg-red-500 px-4 py-3 text-sm font-bold text-white transition hover:bg-red-600"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <Link
                  to="/login"
                  onClick={closeMenu}
                  className="rounded-lg border border-gray-300 px-4 py-3 text-center text-sm font-bold text-gray-800 transition hover:bg-gray-100"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={closeMenu}
                  className="rounded-lg bg-orange-500 px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-orange-600"
                >
                  Register
                </Link>
              </div>
            )}

          </div>
        </div>
      )}

    </nav>
  );
}

export default Navbar;