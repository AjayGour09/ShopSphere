
import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    totalItems,
    totalPrice,
  } = useCart();

  // Empty Cart
  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 py-12 text-center">
        <div className="text-6xl mb-5">🛒</div>

        <h2 className="text-2xl sm:text-3xl font-bold mb-3">
          Your Cart is Empty
        </h2>

        <p className="text-gray-500 text-sm sm:text-base mb-6 max-w-md">
          Looks like you haven't added anything to your cart.
          Explore our products and find something you love.
        </p>

        <Link
          to="/products"
          className="bg-black text-white px-6 py-3 rounded-md text-sm sm:text-base font-medium hover:bg-gray-800 transition"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">

      {/* Page Heading */}
      <div className="mb-7 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold">
          Shopping Cart
        </h1>

        <p className="text-gray-500 text-sm mt-2">
          {totalItems} {totalItems === 1 ? "Item" : "Items"} in your cart
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">

        {/* Cart Products */}
        <div className="lg:col-span-2 space-y-4 sm:space-y-5">

          {cart.map((item) => (
            <div
              key={`${item.id}-${item.size}-${item.color || ""}`}
              className="flex flex-col sm:flex-row gap-4 sm:gap-5 border border-gray-200 rounded-xl p-3 sm:p-4 bg-white hover:shadow-sm transition"
            >

              {/* Product Image */}
              <Link
                to={`/product/${item.id}`}
                className="shrink-0"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full sm:w-32 md:w-36 h-48 sm:h-36 object-cover rounded-lg bg-gray-100"
                />
              </Link>

              {/* Product Details */}
              <div className="flex-1 min-w-0">

                <Link to={`/product/${item.id}`}>
                  <h2 className="text-base sm:text-lg font-semibold hover:text-orange-600 transition line-clamp-2">
                    {item.name}
                  </h2>
                </Link>

                <p className="text-gray-500 text-sm mt-1">
                  {item.category}
                </p>

                {/* Size */}
                {item.size && (
                  <p className="text-sm mt-2">
                    Size:{" "}
                    <span className="font-medium">
                      {item.size}
                    </span>
                  </p>
                )}

                {/* Color */}
                {item.color && (
                  <p className="text-sm mt-1">
                    Color:{" "}
                    <span className="font-medium">
                      {item.color}
                    </span>
                  </p>
                )}

                {/* Price */}
                <p className="font-semibold mt-3 text-base">
                  ₹{Number(item.price).toLocaleString("en-IN")}
                </p>

                {/* Quantity Controls */}
                <div className="flex items-center gap-3 mt-4">

                  <span className="text-sm text-gray-600">
                    Quantity:
                  </span>

                  <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">

                    <button
                      onClick={() =>
                        updateQuantity(
                          item.id,
                          item.size,
                          -1,
                          item.color
                        )
                      }
                      disabled={item.quantity <= 1}
                      className="w-9 h-9 flex items-center justify-center text-lg hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
                      aria-label="Decrease quantity"
                    >
                      -
                    </button>

                    <span className="w-9 text-center text-sm font-semibold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        updateQuantity(
                          item.id,
                          item.size,
                          1,
                          item.color
                        )
                      }
                      disabled={
                        item.quantity >=
                        (Number(item.stock) || Infinity)
                      }
                      className="w-9 h-9 flex items-center justify-center text-lg hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>

                  </div>
                </div>

                {/* Remove Button */}
                <button
                  onClick={() =>
                    removeFromCart(
                      item.id,
                      item.size,
                      item.color
                    )
                  }
                  className="text-red-600 text-sm mt-4 hover:text-red-800 hover:underline transition"
                >
                  Remove
                </button>

              </div>

              {/* Item Total */}
              <div className="sm:text-right border-t sm:border-t-0 pt-3 sm:pt-0 flex sm:block justify-between items-center">

                <span className="text-sm text-gray-500 sm:hidden">
                  Item Total
                </span>

                <p className="font-bold text-base sm:text-lg">
                  ₹{(
                    Number(item.price) * item.quantity
                  ).toLocaleString("en-IN")}
                </p>

              </div>

            </div>
          ))}

        </div>

        {/* Order Summary */}
        <div className="border border-gray-200 rounded-xl p-5 sm:p-6 h-fit bg-white shadow-sm lg:sticky lg:top-24">

          <h2 className="text-xl font-bold mb-6">
            Order Summary
          </h2>

          {/* Items */}
          <div className="flex justify-between mb-4 text-sm sm:text-base">
            <span className="text-gray-600">
              Items
            </span>

            <span className="font-medium">
              {totalItems}
            </span>
          </div>

          {/* Subtotal */}
          <div className="flex justify-between mb-4 text-sm sm:text-base">
            <span className="text-gray-600">
              Subtotal
            </span>

            <span className="font-medium">
              ₹{totalPrice.toLocaleString("en-IN")}
            </span>
          </div>

          {/* Shipping */}
          <div className="flex justify-between mb-4 text-sm sm:text-base">
            <span className="text-gray-600">
              Shipping
            </span>

            <span className="text-green-600 font-medium">
              Free
            </span>
          </div>

          <hr className="my-5 border-gray-200" />

          {/* Total */}
          <div className="flex justify-between text-lg font-bold">
            <span>
              Total
            </span>

            <span>
              ₹{totalPrice.toLocaleString("en-IN")}
            </span>
          </div>

          {/* Checkout Button */}
          <Link
            to="/checkout"
            className="block text-center bg-black text-white py-3.5 rounded-lg mt-6 text-sm sm:text-base font-semibold hover:bg-gray-800 transition"
          >
            Proceed to Checkout
          </Link>

          {/* Continue Shopping */}
          <Link
            to="/products"
            className="block text-center text-sm mt-4 text-gray-600 hover:text-black hover:underline transition"
          >
            Continue Shopping
          </Link>

        </div>

      </div>
    </div>
  );
};

export default Cart;
