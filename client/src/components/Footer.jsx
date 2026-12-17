
import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  const categories = ["Men", "Women", "Shoes", "Watches", "Bags", "Kids"];

  return (
    <footer className="bg-gray-900 px-5 py-10 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">

        <div>
          <h2 className="text-2xl font-extrabold">
            Shop<span className="text-orange-500">Sphere</span>
          </h2>

          <p className="mt-3 text-sm leading-6 text-gray-400">
            Discover fashion, lifestyle and accessories
            with ShopSphere.
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-bold">Quick Links</h3>

          <div className="flex flex-col gap-3 text-sm text-gray-400">
            <Link to="/" className="hover:text-orange-500">Home</Link>
            <Link to="/products" className="hover:text-orange-500">Products</Link>
            <Link to="/cart" className="hover:text-orange-500">Cart</Link>
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-bold">Categories</h3>

          <div className="flex flex-col gap-3 text-sm text-gray-400">
            {categories.map((category) => (
              <Link
                key={category}
                to={`/products/${category}`}
                className="hover:text-orange-500"
              >
                {category}
              </Link>
            ))}
          </div>
        </div>

      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-gray-700 pt-5 text-center text-sm text-gray-400">
        © 2026 ShopSphere. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
