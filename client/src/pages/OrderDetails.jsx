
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
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <p className="text-center font-semibold text-orange-500">
          Loading Order Details...
        </p>
      </div>
    );
  }

  if (error && !order) {
    return (
      <div className="px-4 py-16 text-center sm:py-20">
        <p className="text-sm text-red-500 sm:text-base">
          {error}
        </p>

        <Link
          to="/my-orders"
          className="mt-5 inline-block text-sm font-medium text-orange-500 underline sm:text-base"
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
    <div className="min-h-screen bg-gray-50 px-3 py-8 sm:px-5 sm:py-10 lg:px-8 lg:py-12">
      <div className="mx-auto max-w-5xl">

        {/* Back Button */}
        <Link
          to="/my-orders"
          className="mb-5 inline-block text-sm font-medium text-orange-500 transition hover:text-orange-600 sm:mb-6 sm:text-base"
        >
          ← Back to My Orders
        </Link>

        <div className="rounded-xl bg-white p-4 shadow-sm sm:rounded-2xl sm:p-6 lg:p-8">

          {/* Order Header */}
          <div className="flex flex-col gap-4 border-b pb-5 sm:flex-row sm:items-start sm:justify-between sm:pb-6">

            <div className="min-w-0">
              <h1 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
                Order Details
              </h1>

              <p className="mt-2 break-all text-xs text-gray-500 sm:text-sm">
                Order ID: {order._id}
              </p>

              <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                Ordered on:{" "}
                {new Date(order.createdAt).toLocaleString("en-IN")}
              </p>
            </div>

            <span
              className={`w-fit rounded-full px-4 py-2 text-xs font-semibold sm:text-sm ${
                statusColors[order.orderStatus] ||
                "bg-gray-100 text-gray-700"
              }`}
            >
              {order.orderStatus}
            </span>

          </div>

          {/* Error Message */}
          {error && (
            <p className="mt-5 rounded-lg bg-red-100 p-3 text-xs text-red-600 sm:text-sm">
              {error}
            </p>
          )}

          {/* Ordered Products */}
          <section className="border-b py-5 sm:py-6">
            <h2 className="mb-4 text-lg font-bold text-gray-900 sm:mb-5 sm:text-xl">
              Ordered Products
            </h2>

            <div className="space-y-5">
              {order.orderItems.map((item, index) => (

                <div
                  key={`${item.productId}-${index}`}
                  className="flex items-start gap-3 sm:items-center sm:gap-4"
                >

                  {/* Product Image */}
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-16 w-16 shrink-0 rounded-lg object-cover sm:h-20 sm:w-20"
                    />
                  ) : (
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-[10px] text-gray-400 sm:h-20 sm:w-20 sm:text-xs">
                      No Image
                    </div>
                  )}

                  {/* Product Information */}
                  <div className="min-w-0 flex-1">
                    <h3 className="break-words text-sm font-semibold text-gray-800 sm:text-base">
                      {item.name}
                    </h3>

                    <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                      Quantity: {item.quantity}
                    </p>

                    {item.size && (
                      <p className="text-xs text-gray-500 sm:text-sm">
                        Size: {item.size}
                      </p>
                    )}

                    <p className="mt-1 text-xs text-gray-600 sm:text-sm">
                      Price: ₹{item.price} each
                    </p>
                  </div>

                  {/* Total Product Price */}
                  <p className="shrink-0 text-sm font-bold text-gray-800 sm:text-base">
                    ₹{item.price * item.quantity}
                  </p>

                </div>

              ))}
            </div>
          </section>

          {/* Delivery and Payment Information */}
          <section className="grid grid-cols-1 gap-6 border-b py-5 sm:grid-cols-2 sm:gap-8 sm:py-6">

            {/* Delivery Address */}
            <div>
              <h2 className="mb-3 text-base font-bold text-gray-900 sm:text-lg">
                Delivery Address
              </h2>

              <p className="break-words text-sm font-semibold text-gray-800">
                {order.shippingAddress.name}
              </p>

              <p className="mt-1 text-xs text-gray-600 sm:text-sm">
                {order.shippingAddress.phone}
              </p>

              <p className="mt-1 break-words text-xs text-gray-600 sm:text-sm">
                {order.shippingAddress.address}
              </p>

              <p className="break-words text-xs text-gray-600 sm:text-sm">
                {order.shippingAddress.city} -{" "}
                {order.shippingAddress.pincode}
              </p>
            </div>

            {/* Payment Information */}
            <div>
              <h2 className="mb-3 text-base font-bold text-gray-900 sm:text-lg">
                Payment Information
              </h2>

              <p className="text-xs text-gray-600 sm:text-sm">
                Method: {order.paymentMethod}
              </p>

              <p className="mt-1 text-xs text-gray-600 sm:text-sm">
                Payment Status: {order.paymentStatus}
              </p>
            </div>

          </section>

          {/* Total and Cancel Order */}
          <div className="flex flex-col gap-4 pt-5 sm:flex-row sm:items-center sm:justify-between sm:pt-6">

            <div>
              <p className="text-xs text-gray-500 sm:text-sm">
                Total Amount
              </p>

              <p className="mt-1 text-2xl font-extrabold text-orange-500 sm:text-3xl">
                ₹{order.totalAmount}
              </p>
            </div>

            {order.orderStatus === "Processing" && (
              <button
                onClick={handleCancelOrder}
                disabled={cancelling}
                className="w-full rounded-lg bg-red-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:text-base"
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
