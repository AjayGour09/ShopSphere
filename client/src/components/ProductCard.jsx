
import React from "react";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      <Link
        to={`/product/${product._id}`}
        className="flex h-full flex-col"
      >

        {/* Product Image */}
        <div className="relative h-44 overflow-hidden bg-gray-100 sm:h-52 md:h-60 lg:h-64">

          <img
            src={product.image}
            alt={product.name || "Product"}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />

          {/* Category Badge */}
          {product.category && (
            <span className="absolute left-2 top-2 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-gray-700 shadow-sm sm:left-3 sm:top-3">
              {product.category}
            </span>
          )}

        </div>

        {/* Product Details */}
        <div className="flex flex-1 flex-col p-3 sm:p-4 md:p-5">

          {/* Product Name */}
          <h3 className="line-clamp-2 min-h-10 text-sm font-bold leading-5 text-gray-900 transition-colors group-hover:text-orange-500 sm:text-base md:text-lg">
            {product.name}
          </h3>

          {/* Price */}
          <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1">

            <span className="text-lg font-bold text-gray-900 sm:text-xl">
              ₹{product.price}
            </span>

            {product.oldPrice && (
              <span className="text-xs text-gray-400 line-through sm:text-sm">
                ₹{product.oldPrice}
              </span>
            )}

          </div>

          {/* View Details */}
          <div className="mt-auto pt-4">

            <span className="inline-flex items-center gap-1 text-sm font-semibold text-orange-500 transition-all group-hover:gap-2">
              View Details
              <span aria-hidden="true">→</span>
            </span>

          </div>

        </div>

      </Link>

    </div>
  );
}

export default ProductCard;
