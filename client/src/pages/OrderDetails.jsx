
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function OrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);
  const [error, setError] = useState("");

  const fetchOrder = async () => {
    try {
      const response = await api.get(`/orders/${id}`);
      setOrder(response.data.data);
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to load order details."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const handleCancelOrder = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this order?"
    );

    if (!confirmed) return;

    try {
      setCancelling(true);
      setError("");

      const response = await api.patch(
        `/orders/${id}/cancel`
      );

      setOrder(response.data.data);
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to cancel order."
      );
    } finally {
      setCancelling(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="font-semibold text-orange-500">
          Loading Order Details...
        </p>
      </div>
    );
  }

  if (error && !order) {
    return (
      <div className="px-4 py-20 text-center">
        <p className="text-red-500">{error}</p>

        <Link
          to="/my-orders"
          className="mt-5 inline-block text-orange-500 underline"
        >
          Back to My Orders
        </Link>
      </div>
    );
  }

  if (!order) return null;

  const statusColors = {
    Processing: "bg-yellow-100 text-yellow-700",
    Shipped: "bg-blue-100 text-blue-700",
    Delivered: "bg-green-100 text-green-700",
    Cancelled: "bg-red-100 text-red-700",
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-5xl">
        <Link
          to="/my-orders"
          className="mb-6 inline-block font-medium text-orange-500 hover:text-orange-600"
        >
          ← Back to My Orders
        </Link>

        <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b pb-6">
            <div>
              <h1 className="text-2xl font-extrabold text-gray-900">
                Order Details
              </h1>

              <p className="mt-2 break-all text-sm text-gray-500">
                Order ID: {order._id}
              </p>

              <p className="mt-1 text-sm text-gray-500">
                Ordered on:{" "}
                {new Date(order.createdAt).toLocaleString("en-IN")}
              </p>
            </div>

            <span
              className={`rounded-full px-4 py-2 text-sm font-semibold ${
                statusColors[order.orderStatus] ||
                "bg-gray-100 text-gray-700"
              }`}
            >
              {order.orderStatus}
            </span>
          </div>

          {error && (
            <p className="mt-5 rounded-lg bg-red-100 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <section className="border-b py-6">
            <h2 className="mb-5 text-xl font-bold">
              Ordered Products
            </h2>

            <div className="space-y-5">
              {order.orderItems.map((item, index) => (
                <div
                  key={`${item.productId}-${index}`}
                  className="flex flex-wrap items-center gap-4"
                >
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-20 w-20 rounded-lg object-cover"
                    />
                  ) : (
                    <div className="flex h-20 w-20 items-center justify-center rounded-lg bg-gray-100 text-xs text-gray-400">
                      No Image
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-gray-800">
                      {item.name}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      Quantity: {item.quantity}
                    </p>

                    {item.size && (
                      <p className="text-sm text-gray-500">
                        Size: {item.size}
                      </p>
                    )}

                    <p className="mt-1 text-sm text-gray-600">
                      Price: ₹{item.price} each
                    </p>
                  </div>

                  <p className="font-bold text-gray-800">
                    ₹{item.price * item.quantity}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="grid gap-8 border-b py-6 sm:grid-cols-2">
            <div>
              <h2 className="mb-3 text-lg font-bold">
                Delivery Address
              </h2>

              <p className="font-semibold">
                {order.shippingAddress.name}
              </p>

              <p className="mt-1 text-sm text-gray-600">
                {order.shippingAddress.phone}
              </p>

              <p className="mt-1 text-sm text-gray-600">
                {order.shippingAddress.address}
              </p>

              <p className="text-sm text-gray-600">
                {order.shippingAddress.city} -{" "}
                {order.shippingAddress.pincode}
              </p>
            </div>

            <div>
              <h2 className="mb-3 text-lg font-bold">
                Payment Information
              </h2>

              <p className="text-sm text-gray-600">
                Method: {order.paymentMethod}
              </p>

              <p className="mt-1 text-sm text-gray-600">
                Payment Status: {order.paymentStatus}
              </p>
            </div>
          </section>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-6">
            <div>
              <p className="text-sm text-gray-500">
                Total Amount
              </p>

              <p className="text-2xl font-extrabold text-orange-500">
                ₹{order.totalAmount}
              </p>
            </div>

            {order.orderStatus === "Processing" && (
              <button
                onClick={handleCancelOrder}
                disabled={cancelling}
                className="rounded-lg bg-red-500 px-6 py-3 font-semibold text-white hover:bg-red-600 disabled:opacity-50"
              >
                {cancelling ? "Cancelling..." : "Cancel Order"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderDetails;
