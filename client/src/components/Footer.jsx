import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  const categories = ["Men", "Women", "Shoes", "Watches", "Bags", "Kids"];

  return (
    <footer className="bg-gray-900 px-4 py-8 text-white sm:px-6 sm:py-10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 md:gap-10">

        {/* Brand Section */}
        <div>
          <h2 className="text-2xl font-extrabold">
            Shop<span className="text-orange-500">Sphere</span>
          </h2>

          <p className="mt-3 max-w-xs text-sm leading-6 text-gray-400">
            Discover fashion, lifestyle and accessories
            with ShopSphere.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-4 font-bold">Quick Links</h3>

          <div className="flex flex-col gap-3 text-sm text-gray-400">
            <Link to="/" className="transition hover:text-orange-500">
              Home
            </Link>

            <Link to="/products" className="transition hover:text-orange-500">
              Products
            </Link>

            <Link to="/cart" className="transition hover:text-orange-500">
              Cart
            </Link>
          </div>
        </div>

        {/* Categories */}
        <div>
          <h3 className="mb-4 font-bold">Categories</h3>

          <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm text-gray-400 sm:grid-cols-1">
            {categories.map((category) => (
              <Link
                key={category}
                to={`/products/${category}`}
                className="transition hover:text-orange-500"
              >
                {category}
              </Link>
            ))}
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="mx-auto mt-8 max-w-7xl border-t border-gray-700 pt-5 text-center text-xs text-gray-400 sm:mt-10 sm:text-sm">
        © 2026 ShopSphere. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
