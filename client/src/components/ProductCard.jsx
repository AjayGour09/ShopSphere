
import React from "react";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

      <Link to={`/product/${product._id}`}>
        <div className="h-64 overflow-hidden bg-gray-100">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-300 hover:scale-105"
          />
        </div>

        <div className="p-5">

          <p className="text-sm font-medium text-orange-500">
            {product.category}
          </p>

          <h3 className="mt-2 text-lg font-bold text-gray-900">
            {product.name}
          </h3>

          <div className="mt-3 flex items-center gap-3">
            <span className="text-xl font-bold text-gray-900">
              ₹{product.price}
            </span>

            {product.oldPrice && (
              <span className="text-sm text-gray-400 line-through">
                ₹{product.oldPrice}
              </span>
            )}
          </div>

          <p className="mt-3 text-sm font-semibold text-orange-500">
            View Details →
          </p>

        </div>
      </Link>

    </div>
  );
}

export default ProductCard;
