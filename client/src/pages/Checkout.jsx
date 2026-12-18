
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

      // Send only product ID, quantity and selected variants.
      // Backend will calculate actual price from MongoDB.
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

  // Order success page
  if (orderPlaced) {
    return (
      <div className="flex min-h-[65vh] flex-col items-center justify-center px-5 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-5xl font-bold text-green-600">
          ✓
        </div>

        <h1 className="mt-5 text-3xl font-extrabold">
          Order Placed Successfully!
        </h1>

        <p className="mt-3 text-gray-500">
          Thank you for shopping with ShopSphere.
        </p>

        <p className="mt-2 text-sm text-gray-600">
          Order ID: {orderId}
        </p>

        <p className="mt-3 rounded-lg bg-green-50 px-4 py-2 text-sm text-green-700">
          Payment Method: Cash on Delivery
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/my-orders"
            className="rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white hover:bg-orange-600"
          >
            View My Orders
          </Link>

          <Link
            to="/"
            className="rounded-lg border border-gray-300 px-6 py-3 font-semibold hover:bg-gray-100"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  // Empty cart
  if (cart.length === 0) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-2xl font-bold">
          Your Cart is Empty
        </h1>

        <p className="mt-2 text-gray-500">
          Add some products before checkout.
        </p>

        <Link
          to="/products"
          className="mt-5 inline-block rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white"
        >
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-5 py-12">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-3">

        {/* Checkout Form */}
        <div className="rounded-xl bg-white p-6 shadow-sm lg:col-span-2">
          <h1 className="mb-7 text-3xl font-extrabold">
            Checkout
          </h1>

          {error && (
            <p className="mb-5 rounded-lg bg-red-100 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Full Name */}
            <div>
              <label className="mb-2 block font-medium">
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
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-500"
              />
            </div>

            {/* Mobile Number */}
            <div>
              <label className="mb-2 block font-medium">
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
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-500"
              />
            </div>

            {/* Address */}
            <div>
              <label className="mb-2 block font-medium">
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
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-500"
              />
            </div>

            {/* City and Pincode */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block font-medium">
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
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="mb-2 block font-medium">
                  Pincode
                </label>

                <input
                  type="text"
                  name="pincode"
                  value={form.pincode}
                  onChange={handleChange}
                  required
                  pattern="[0-9]{6}"
                  maxLength={6}
                  placeholder="6 digit pincode"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-500"
                />
              </div>
            </div>

            {/* Payment Method */}
            <div className="rounded-lg bg-gray-50 p-4">
              <p className="font-semibold">
                Payment Method
              </p>

              <p className="mt-1 text-sm text-gray-600">
                Cash on Delivery (COD)
              </p>
            </div>

            {/* Place Order */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-orange-500 py-3 font-bold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Placing Order..."
                : "Place Order"}
            </button>

          </form>
        </div>

        {/* Order Summary */}
        <div className="h-fit rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-bold">
            Your Order
          </h2>

          {cart.map((item) => (
            <div
              key={`${item.id}-${item.size}-${item.color || ""}`}
              className="flex justify-between gap-3 border-b py-3 text-sm"
            >
              <div className="text-gray-600">
                <p>{item.name}</p>

                <p className="mt-1 text-xs text-gray-400">
                  Qty: {item.quantity}
                  {item.size && ` | Size: ${item.size}`}
                  {item.color && ` | Color: ${item.color}`}
                </p>
              </div>

              <span className="font-semibold whitespace-nowrap">
                ₹{(
                  Number(item.price) * item.quantity
                ).toLocaleString("en-IN")}
              </span>
            </div>
          ))}

          <div className="mt-5 flex justify-between text-sm">
            <span>Shipping</span>
            <span className="font-medium text-green-600">
              Free
            </span>
          </div>

          <div className="mt-5 flex justify-between border-t pt-5 text-lg font-bold">
            <span>Cart Total</span>

            <span>
              ₹{totalPrice.toLocaleString("en-IN")}
            </span>
          </div>

          <p className="mt-3 text-xs text-gray-500">
            Final product prices are verified by the server when you place your order.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Checkout;
