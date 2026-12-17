
import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    totalPrice,
  } = useCart();

  if (cart.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
        <h1 className="text-3xl font-bold text-gray-900">
          Your Cart is Empty
        </h1>

        <p className="mt-3 text-gray-500">
          Add some products to your cart.
        </p>

        <Link
          to="/products"
          className="mt-6 rounded-lg bg-orange-500 px-7 py-3 font-semibold text-white hover:bg-orange-600"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-5 py-12">
      <div className="mx-auto max-w-6xl">

        <h1 className="mb-8 text-3xl font-extrabold">
          Shopping Cart
        </h1>

        <div className="grid gap-8 lg:grid-cols-3">

          {/* Cart Items */}
          <div className="space-y-5 lg:col-span-2">
            {cart.map((item) => (
              <div
                key={`${item.id}-${item.size}`}
                className="flex flex-col gap-5 rounded-xl bg-white p-5 shadow-sm sm:flex-row"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-36 w-full rounded-lg object-cover sm:w-32"
                />

                <div className="flex-1">
                  <h2 className="text-lg font-bold">
                    {item.name}
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Category: {item.category}
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    Size: {item.size}
                  </p>

                  <p className="mt-2 font-bold text-orange-500">
                    ₹{item.price}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    <div className="flex items-center rounded-lg border">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.size, -1)
                        }
                        className="px-3 py-1 text-lg"
                      >
                        −
                      </button>

                      <span className="px-3">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.size, 1)
                        }
                        className="px-3 py-1 text-lg"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() =>
                        removeFromCart(item.id, item.size)
                      }
                      className="text-sm font-semibold text-red-500 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <div className="font-bold">
                  ₹{item.price * item.quantity}
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="h-fit rounded-xl bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-xl font-bold">
              Order Summary
            </h2>

            <div className="flex justify-between py-3 text-gray-600">
              <span>Subtotal</span>
              <span>₹{totalPrice}</span>
            </div>

            <div className="flex justify-between py-3 text-gray-600">
              <span>Delivery</span>
              <span className="text-green-600">Free</span>
            </div>

            <div className="my-3 border-t" />

            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span>₹{totalPrice}</span>
            </div>

            <Link
              to="/checkout"
              className="mt-6 block rounded-lg bg-orange-500 py-3 text-center font-semibold text-white hover:bg-orange-600"
            >
              Proceed to Checkout
            </Link>

            <Link
              to="/products"
              className="mt-4 block text-center text-sm text-gray-600 hover:text-orange-500"
            >
              Continue Shopping
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Cart;
