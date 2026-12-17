
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await api.get("/orders/my-orders");
        setOrders(response.data.data);
      } catch (error) {
        setError(
          error.response?.data?.message ||
          "Unable to load your orders."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="font-semibold text-orange-500">
          Loading your orders...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="px-4 py-20 text-center">
        <p className="text-red-500">{error}</p>

        <button
          onClick={() => window.location.reload()}
          className="mt-5 rounded-lg bg-orange-500 px-5 py-2 text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-5xl">

        {/* Page Heading */}
        <h1 className="mb-2 text-3xl font-extrabold text-gray-900">
          My Orders
        </h1>

        <p className="mb-8 text-gray-500">
          Check your ShopSphere order history.
        </p>

        {/* Empty Orders */}
        {orders.length === 0 ? (
          <div className="rounded-2xl bg-white px-6 py-16 text-center shadow-sm">
            <div className="mb-4 text-5xl">🛍️</div>

            <h2 className="text-2xl font-bold text-gray-800">
              No Orders Yet
            </h2>

            <p className="mt-2 text-gray-500">
              You haven't placed any orders yet.
            </p>

            <Link
              to="/products"
              className="mt-6 inline-block rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white hover:bg-orange-600"
            >
              Start Shopping
            </Link>
          </div>
        ) : (

          /* Orders List */
          <div className="space-y-6">
            {orders.map((order) => (

              <div
                key={order._id}
                className="rounded-2xl bg-white p-6 shadow-sm"
              >

                {/* Order Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 border-b pb-4">

                  <div>
                    <p className="text-sm text-gray-500">
                      Order ID
                    </p>

                    <p className="mt-1 break-all font-semibold text-gray-800">
                      {order._id}
                    </p>

                    <p className="mt-2 text-sm text-gray-500">
                      Ordered on:{" "}
                      {new Date(order.createdAt).toLocaleString("en-IN")}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-4 py-2 text-sm font-semibold ${
                      order.orderStatus === "Processing"
                        ? "bg-yellow-100 text-yellow-700"
                        : order.orderStatus === "Shipped"
                        ? "bg-blue-100 text-blue-700"
                        : order.orderStatus === "Delivered"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {order.orderStatus}
                  </span>

                </div>

                {/* Products */}
                <div className="space-y-4 py-5">

                  {order.orderItems.map((item, index) => (

                    <div
                      key={`${item.productId}-${index}`}
                      className="flex items-center gap-4"
                    >

                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-16 w-16 rounded-lg object-cover"
                        />
                      ) : (
                        <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-gray-100 text-xs text-gray-400">
                          No Image
                        </div>
                      )}

                      <div className="flex-1">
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
                      </div>

                      <p className="font-semibold text-gray-800">
                        ₹{item.price * item.quantity}
                      </p>

                    </div>

                  ))}

                </div>

                {/* Payment and Total */}
                <div className="flex flex-wrap justify-between gap-4 border-t pt-4">

                  <div>
                    <p className="text-sm text-gray-500">
                      Payment
                    </p>

                    <p className="mt-1 font-medium text-gray-800">
                      {order.paymentMethod} - {order.paymentStatus}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-sm text-gray-500">
                      Total Amount
                    </p>

                    <p className="mt-1 text-xl font-bold text-orange-500">
                      ₹{order.totalAmount}
                    </p>
                  </div>

                </div>

                {/* Delivery Address */}
                <div className="mt-4 rounded-lg bg-gray-50 p-4">

                  <p className="font-semibold text-gray-800">
                    Delivery Address
                  </p>

                  <p className="mt-1 text-sm text-gray-600">
                    {order.shippingAddress.name},{" "}
                    {order.shippingAddress.phone}
                  </p>

                  <p className="text-sm text-gray-600">
                    {order.shippingAddress.address},{" "}
                    {order.shippingAddress.city} -{" "}
                    {order.shippingAddress.pincode}
                  </p>

                </div>

                {/* View Details Button */}
                <div className="mt-5">
                  <Link
                    to={`/order/${order._id}`}
                    className="inline-block rounded-lg border border-orange-500 px-5 py-2 font-semibold text-orange-500 transition hover:bg-orange-500 hover:text-white"
                  >
                    View Details →
                  </Link>
                </div>

              </div>

            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default MyOrders;
