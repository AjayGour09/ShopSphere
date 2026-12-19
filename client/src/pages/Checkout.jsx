
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import api from "../services/api";

function Checkout() {
  const { cart, totalPrice, clearCart } = useCart();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (cart.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    try {
      setLoading(true);

      const orderItems = cart.map((item) => ({
        productId: String(item.id),
        quantity: Number(item.quantity),
        size: item.size || "",
        color: item.color || "",
      }));

      const response = await api.post("/orders", {
        orderItems,
        shippingAddress: {
          name: form.name.trim(),
          phone: form.phone.trim(),
          address: form.address.trim(),
          city: form.city.trim(),
          pincode: form.pincode.trim(),
        },
        paymentMethod: "COD",
      });

      if (!response.data?.success || !response.data?.data?._id) {
        throw new Error("Order confirmation could not be verified.");
      }

      setOrderId(response.data.data._id);

      // Clear cart only after successful order creation
      clearCart();

      setOrderPlaced(true);
    } catch (error) {
      console.error("Checkout Error:", error);

      setError(
        error.response?.data?.message ||
        error.message ||
        "Unable to place order. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Order Success Page
  if (orderPlaced) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 py-12 text-center">

        <div className="flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full bg-green-100 text-4xl sm:text-5xl font-bold text-green-600">
          ✓
        </div>

        <h1 className="mt-6 text-2xl sm:text-3xl font-extrabold">
          Order Placed Successfully!
        </h1>

        <p className="mt-3 text-sm sm:text-base text-gray-500">
          Thank you for shopping with ShopSphere.
        </p>

        <p className="mt-3 text-xs sm:text-sm text-gray-600 break-all">
          Order ID: {orderId}
        </p>

        <p className="mt-4 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">
          Payment Method: Cash on Delivery
        </p>

        <div className="mt-7 flex w-full max-w-md flex-col sm:flex-row justify-center gap-3">

          <Link
            to="/my-orders"
            className="rounded-lg bg-orange-500 px-6 py-3 text-sm sm:text-base font-semibold text-white text-center hover:bg-orange-600 transition"
          >
            View My Orders
          </Link>

          <Link
            to="/"
            className="rounded-lg border border-gray-300 px-6 py-3 text-sm sm:text-base font-semibold text-center hover:bg-gray-100 transition"
          >
            Back to Home
          </Link>

        </div>
      </div>
    );
  }

  // Empty Cart
  if (cart.length === 0) {
    return (
      <div className="min-h-[65vh] flex flex-col items-center justify-center px-4 py-12 text-center">

        <div className="text-6xl mb-5">🛒</div>

        <h1 className="text-2xl sm:text-3xl font-bold">
          Your Cart is Empty
        </h1>

        <p className="mt-3 text-sm sm:text-base text-gray-500">
          Add some products before checkout.
        </p>

        <Link
          to="/products"
          className="mt-6 inline-block rounded-lg bg-orange-500 px-6 py-3 text-sm sm:text-base font-semibold text-white hover:bg-orange-600 transition"
        >
          Shop Now
        </Link>

      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">

        {/* Checkout Form */}
        <div className="rounded-xl border border-gray-100 bg-white p-4 sm:p-6 md:p-8 shadow-sm lg:col-span-2">

          <div className="mb-7">
            <h1 className="text-2xl sm:text-3xl font-extrabold">
              Checkout
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Enter your delivery details to place your order.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Full Name */}
            <div>
              <label className="mb-2 block text-sm sm:text-base font-medium text-gray-700">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                maxLength={100}
                placeholder="Enter your name"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm sm:text-base outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              />
            </div>

            {/* Mobile Number */}
            <div>
              <label className="mb-2 block text-sm sm:text-base font-medium text-gray-700">
                Mobile Number
              </label>

              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
                pattern="[0-9]{10}"
                maxLength={10}
                placeholder="10 digit mobile number"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm sm:text-base outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              />
            </div>

            {/* Address */}
            <div>
              <label className="mb-2 block text-sm sm:text-base font-medium text-gray-700">
                Full Address
              </label>

              <textarea
                name="address"
                value={form.address}
                onChange={handleChange}
                required
                maxLength={500}
                rows={3}
                placeholder="House number, street, area..."
                className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 text-sm sm:text-base outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              />
            </div>

            {/* City and Pincode */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm sm:text-base font-medium text-gray-700">
                  City
                </label>

                <input
                  type="text"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  required
                  maxLength={100}
                  placeholder="Enter city"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm sm:text-base outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm sm:text-base font-medium text-gray-700">
                  Pincode
                </label>

                <input
                  type="text"
                  inputMode="numeric"
                  name="pincode"
                  value={form.pincode}
                  onChange={handleChange}
                  required
                  pattern="[0-9]{6}"
                  maxLength={6}
                  placeholder="6 digit pincode"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm sm:text-base outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />
              </div>

            </div>

            {/* Payment Method */}
            <div className="rounded-lg border border-orange-100 bg-orange-50 p-4">

              <p className="font-semibold text-gray-800">
                Payment Method
              </p>

              <div className="mt-2 flex items-center gap-2">
                <span className="text-green-600">✓</span>

                <p className="text-sm text-gray-600">
                  Cash on Delivery (COD)
                </p>
              </div>

            </div>

            {/* Place Order Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-orange-500 py-3.5 text-sm sm:text-base font-bold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Placing Order..." : "Place Order"}
            </button>

          </form>
        </div>

        {/* Order Summary */}
        <div className="h-fit rounded-xl border border-gray-100 bg-white p-5 sm:p-6 shadow-sm lg:sticky lg:top-24">

          <h2 className="mb-5 text-xl font-bold">
            Your Order
          </h2>

          {/* Cart Products */}
          <div className="max-h-[400px] overflow-y-auto">

            {cart.map((item) => (
              <div
                key={`${item.id}-${item.size}-${item.color || ""}`}
                className="flex justify-between gap-3 border-b border-gray-100 py-3 text-sm"
              >

                <div className="min-w-0 text-gray-600">

                  <p className="font-medium text-gray-800 break-words">
                    {item.name}
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    Qty: {item.quantity}
                    {item.size && ` | Size: ${item.size}`}
                    {item.color && ` | Color: ${item.color}`}
                  </p>

                </div>

                <span className="shrink-0 font-semibold text-gray-800">
                  ₹{(
                    Number(item.price) * item.quantity
                  ).toLocaleString("en-IN")}
                </span>

              </div>
            ))}

          </div>

          {/* Shipping */}
          <div className="mt-5 flex justify-between text-sm">
            <span className="text-gray-600">
              Shipping
            </span>

            <span className="font-medium text-green-600">
              Free
            </span>
          </div>

          {/* Cart Total */}
          <div className="mt-5 flex justify-between gap-3 border-t border-gray-200 pt-5 text-base sm:text-lg font-bold">

            <span>
              Cart Total
            </span>

            <span className="shrink-0">
              ₹{totalPrice.toLocaleString("en-IN")}
            </span>

          </div>

          <p className="mt-4 text-xs leading-relaxed text-gray-500">
            Final product prices are verified by the server when you place your order.
          </p>

        </div>

      </div>
    </div>
  );
}

export default Checkout;
