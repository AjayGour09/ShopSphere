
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

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
        <h2 className="text-3xl font-bold mb-3">
          Your Cart is Empty
        </h2>

        <p className="text-gray-500 mb-6">
          Looks like you haven't added anything to your cart.
        </p>

        <Link
          to="/products"
          className="bg-black text-white px-6 py-3 rounded-md hover:bg-gray-800"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8">
        Shopping Cart ({totalItems} Items)
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Cart Products */}
        <div className="lg:col-span-2 space-y-5">
          {cart.map((item) => (
            <div
              key={`${item.id}-${item.size}-${item.color || ""}`}
              className="flex flex-col sm:flex-row gap-5 border rounded-lg p-4"
            >
              {/* Product Image */}
              <Link to={`/product/${item.id}`}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full sm:w-36 h-40 object-cover rounded-md"
                />
              </Link>

              {/* Product Details */}
              <div className="flex-1">
                <Link to={`/product/${item.id}`}>
                  <h2 className="text-lg font-semibold hover:text-gray-600">
                    {item.name}
                  </h2>
                </Link>

                <p className="text-gray-500 text-sm mt-1">
                  {item.category}
                </p>

                {item.size && (
                  <p className="text-sm mt-2">
                    Size: <span className="font-medium">{item.size}</span>
                  </p>
                )}

                {item.color && (
                  <p className="text-sm mt-1">
                    Color: <span className="font-medium">{item.color}</span>
                  </p>
                )}

                <p className="font-semibold mt-3">
                  ₹{Number(item.price).toLocaleString("en-IN")}
                </p>

                {/* Quantity Controls */}
                <div className="flex items-center gap-3 mt-4">
                  <button
                    onClick={() =>
                      updateQuantity(item.id, item.size, -1, item.color)
                    }
                    disabled={item.quantity <= 1}
                    className="border px-3 py-1 rounded disabled:opacity-40"
                  >
                    -
                  </button>

                  <span className="font-medium">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() =>
                      updateQuantity(item.id, item.size, 1, item.color)
                    }
                    disabled={item.quantity >= (Number(item.stock) || Infinity)}
                    className="border px-3 py-1 rounded disabled:opacity-40"
                  >
                    +
                  </button>
                </div>

                {/* Remove Button */}
                <button
                  onClick={() =>
                    removeFromCart(item.id, item.size, item.color)
                  }
                  className="text-red-600 text-sm mt-4 hover:underline"
                >
                  Remove
                </button>
              </div>

              {/* Item Total */}
              <div className="sm:text-right">
                <p className="font-bold">
                  ₹{(
                    Number(item.price) * item.quantity
                  ).toLocaleString("en-IN")}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="border rounded-lg p-6 h-fit">
          <h2 className="text-xl font-bold mb-5">
            Order Summary
          </h2>

          <div className="flex justify-between mb-4">
            <span>Items</span>
            <span>{totalItems}</span>
          </div>

          <div className="flex justify-between mb-4">
            <span>Subtotal</span>
            <span>
              ₹{totalPrice.toLocaleString("en-IN")}
            </span>
          </div>

          <div className="flex justify-between mb-4">
            <span>Shipping</span>
            <span className="text-green-600">Free</span>
          </div>

          <hr className="my-5" />

          <div className="flex justify-between text-lg font-bold">
            <span>Total</span>
            <span>
              ₹{totalPrice.toLocaleString("en-IN")}
            </span>
          </div>

          <Link
            to="/checkout"
            className="block text-center bg-black text-white py-3 rounded-md mt-6 hover:bg-gray-800"
          >
            Proceed to Checkout
          </Link>

          <Link
            to="/products"
            className="block text-center text-sm mt-4 hover:underline"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
