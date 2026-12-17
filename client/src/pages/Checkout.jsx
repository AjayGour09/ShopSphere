
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import api from "../services/api";

function Checkout() {
  const { cart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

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

    if (cart.length === 0) return;

    try {
      setLoading(true);

      const orderItems = cart.map((item) => ({
        productId: String(item.id),
        name: item.name,
        price: Number(item.price),
        quantity: Number(item.quantity),
        size: item.size || "",
        image: item.image || "",
      }));

      const response = await api.post("/orders", {
        orderItems,
        shippingAddress: form,
        paymentMethod: "COD",
      });

      setOrderId(response.data.data._id);
      clearCart();
      setOrderPlaced(true);
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to place order. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (orderPlaced) {
    return (
      <div className="flex min-h-[65vh] flex-col items-center justify-center px-5 text-center">
        <div className="text-6xl font-bold text-green-500">✓</div>

        <h1 className="mt-5 text-3xl font-extrabold">
          Order Placed Successfully!
        </h1>

        <p className="mt-3 text-gray-500">
          Thank you for shopping with ShopSphere.
        </p>

        <p className="mt-2 text-sm text-gray-600">
          Order ID: {orderId}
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

  if (cart.length === 0) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-2xl font-bold">Your Cart is Empty</h1>

        <Link
          to="/products"
          className="mt-5 inline-block text-orange-500 underline"
        >
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-5 py-12">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-3">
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
                placeholder="Enter your name"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-500"
              />
            </div>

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

            <div>
              <label className="mb-2 block font-medium">
                Full Address
              </label>

              <textarea
                name="address"
                value={form.address}
                onChange={handleChange}
                required
                rows={3}
                placeholder="House number, street, area..."
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-500"
              />
            </div>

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

            <div className="rounded-lg bg-gray-50 p-4">
              <p className="font-semibold">Payment Method</p>
              <p className="mt-1 text-sm text-gray-600">
                Cash on Delivery (COD)
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-orange-500 py-3 font-bold text-white hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Placing Order..."
                : `Place Order - ₹${totalPrice}`}
            </button>
          </form>
        </div>

        <div className="h-fit rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-bold">
            Your Order
          </h2>

          {cart.map((item) => (
            <div
              key={`${item.id}-${item.size}`}
              className="flex justify-between gap-3 border-b py-3 text-sm"
            >
              <span className="text-gray-600">
                {item.name} × {item.quantity}
              </span>

              <span className="font-semibold">
                ₹{item.price * item.quantity}
              </span>
            </div>
          ))}

          <div className="mt-5 flex justify-between text-lg font-bold">
            <span>Total</span>
            <span>₹{totalPrice}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
