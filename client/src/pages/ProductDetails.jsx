
import React, { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import products from "../data/products";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState(
    product?.sizes[0] || ""
  );

  if (!product) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-2xl font-bold">
          Product Not Found
        </h2>

        <Link
          to="/products"
          className="mt-4 inline-block text-orange-500"
        >
          Go to Products
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart({
      ...product,
      size: selectedSize,
      quantity,
    });

    navigate("/cart");
  };

  const handleBuyNow = () => {
    addToCart({
      ...product,
      size: selectedSize,
      quantity,
    });

    navigate("/checkout");
  };

  return (
    <div className="min-h-screen bg-gray-50 px-5 py-12">
      <div className="mx-auto grid max-w-6xl gap-10 rounded-2xl bg-white p-6 shadow-sm md:grid-cols-2 md:p-10">

        {/* Product Image */}
        <div className="overflow-hidden rounded-xl bg-gray-100">
          <img
            src={product.image}
            alt={product.name}
            className="max-h-[550px] w-full object-cover"
          />
        </div>

        {/* Product Details */}
        <div className="flex flex-col justify-center">
          <p className="font-semibold text-orange-500">
            {product.category}
          </p>

          <h1 className="mt-3 text-3xl font-extrabold text-gray-900 md:text-4xl">
            {product.name}
          </h1>

          <div className="mt-5 flex items-center gap-4">
            <span className="text-3xl font-bold">
              ₹{product.price}
            </span>

            <span className="text-lg text-gray-400 line-through">
              ₹{product.oldPrice}
            </span>
          </div>

          <p className="mt-6 leading-7 text-gray-600">
            {product.description}
          </p>

          {/* Size */}
          <div className="mt-7">
            <h3 className="mb-3 font-bold">Select Size</h3>

            <div className="flex flex-wrap gap-3">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`rounded-lg border px-5 py-2 ${
                    selectedSize === size
                      ? "border-orange-500 bg-orange-500 text-white"
                      : "border-gray-300 hover:border-orange-500"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="mt-7">
            <h3 className="mb-3 font-bold">Quantity</h3>

            <div className="flex w-fit items-center rounded-lg border">
              <button
                onClick={() =>
                  setQuantity((q) => Math.max(1, q - 1))
                }
                className="px-4 py-2 text-xl"
              >
                −
              </button>

              <span className="px-5 font-semibold">
                {quantity}
              </span>

              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="px-4 py-2 text-xl"
              >
                +
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={handleAddToCart}
              className="flex-1 rounded-lg border border-gray-900 py-3 font-semibold hover:bg-gray-100"
            >
              Add to Cart
            </button>

            <button
              onClick={handleBuyNow}
              className="flex-1 rounded-lg bg-orange-500 py-3 font-semibold text-white hover:bg-orange-600"
            >
              Buy Now
            </button>
          </div>

          <p className="mt-5 text-sm text-gray-500">
            Secure checkout • Easy shopping
          </p>
        </div>

      </div>
    </div>
  );
}

export default ProductDetails;
