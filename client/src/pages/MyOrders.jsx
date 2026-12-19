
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
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <p className="text-center font-semibold text-orange-500">
          Loading your orders...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="px-4 py-16 text-center sm:py-20">
        <p className="text-sm text-red-500 sm:text-base">{error}</p>

        <button
          onClick={() => window.location.reload()}
          className="mt-5 rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600 sm:text-base"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-3 py-8 sm:px-5 sm:py-10 lg:px-8 lg:py-12">
      <div className="mx-auto max-w-5xl">

        {/* Page Heading */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
            My Orders
          </h1>

          <p className="mt-2 text-sm text-gray-500 sm:text-base">
            Check your ShopSphere order history.
          </p>
        </div>

        {/* Empty Orders */}
        {orders.length === 0 ? (
          <div className="rounded-2xl bg-white px-4 py-12 text-center shadow-sm sm:px-6 sm:py-16">
            <div className="mb-4 text-4xl sm:text-5xl">
              🛍️
            </div>

            <h2 className="text-xl font-bold text-gray-800 sm:text-2xl">
              No Orders Yet
            </h2>

            <p className="mt-2 text-sm text-gray-500 sm:text-base">
              You haven't placed any orders yet.
            </p>

            <Link
              to="/products"
              className="mt-6 inline-block rounded-lg bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600 sm:px-6 sm:text-base"
            >
              Start Shopping
            </Link>
          </div>
        ) : (

          /* Orders List */
          <div className="space-y-5 sm:space-y-6">
            {orders.map((order) => (

              <div
                key={order._id}
                className="rounded-xl bg-white p-4 shadow-sm transition hover:shadow-md sm:rounded-2xl sm:p-6"
              >

                {/* Order Header */}
                <div className="flex flex-col gap-3 border-b pb-4 sm:flex-row sm:items-start sm:justify-between sm:gap-4">

                  <div className="min-w-0">
                    <p className="text-xs text-gray-500 sm:text-sm">
                      Order ID
                    </p>

                    <p className="mt-1 break-all text-sm font-semibold text-gray-800 sm:text-base">
                      {order._id}
                    </p>

                    <p className="mt-2 text-xs text-gray-500 sm:text-sm">
                      Ordered on:{" "}
                      {new Date(order.createdAt).toLocaleString("en-IN")}
                    </p>
                  </div>

                  <span
                    className={`w-fit rounded-full px-3 py-1.5 text-xs font-semibold sm:px-4 sm:py-2 sm:text-sm ${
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
                <div className="space-y-4 py-4 sm:py-5">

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

                      {/* Product Details */}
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
                      </div>

                      {/* Product Price */}
                      <p className="shrink-0 text-sm font-semibold text-gray-800 sm:text-base">
                        ₹{item.price * item.quantity}
                      </p>

                    </div>

                  ))}

                </div>

                {/* Payment and Total */}
                <div className="flex flex-col gap-4 border-t pt-4 sm:flex-row sm:items-center sm:justify-between">

                  <div>
                    <p className="text-xs text-gray-500 sm:text-sm">
                      Payment
                    </p>

                    <p className="mt-1 text-sm font-medium text-gray-800 sm:text-base">
                      {order.paymentMethod} - {order.paymentStatus}
                    </p>
                  </div>

                  <div className="sm:text-right">
                    <p className="text-xs text-gray-500 sm:text-sm">
                      Total Amount
                    </p>

                    <p className="mt-1 text-xl font-bold text-orange-500 sm:text-2xl">
                      ₹{order.totalAmount}
                    </p>
                  </div>

                </div>

                {/* Delivery Address */}
                <div className="mt-4 rounded-lg bg-gray-50 p-3 sm:p-4">

                  <p className="text-sm font-semibold text-gray-800 sm:text-base">
                    Delivery Address
                  </p>

                  <p className="mt-1 break-words text-xs text-gray-600 sm:text-sm">
                    {order.shippingAddress.name},{" "}
                    {order.shippingAddress.phone}
                  </p>

                  <p className="break-words text-xs text-gray-600 sm:text-sm">
                    {order.shippingAddress.address},{" "}
                    {order.shippingAddress.city} -{" "}
                    {order.shippingAddress.pincode}
                  </p>

                </div>

                {/* View Details Button */}
                <div className="mt-4 sm:mt-5">
                  <Link
                    to={`/order/${order._id}`}
                    className="inline-block w-full rounded-lg border border-orange-500 px-4 py-2.5 text-center text-sm font-semibold text-orange-500 transition hover:bg-orange-500 hover:text-white sm:w-auto sm:px-5"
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
