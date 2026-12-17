
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function AllOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);

  // FETCH ALL ORDERS
  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/admin/orders");
      setOrders(response.data.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Orders load nahi ho paaye."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // UPDATE ORDER STATUS
  const handleStatusChange = async (orderId, newStatus) => {
    try {
      setUpdatingId(orderId);
      setError("");
      setSuccess("");

      await api.patch(`/admin/orders/${orderId}/status`, {
        orderStatus: newStatus,
      });

      setOrders((previous) =>
        previous.map((order) =>
          order._id === orderId
            ? { ...order, orderStatus: newStatus }
            : order
        )
      );

      setSuccess("Order status successfully updated!");
    } catch (err) {
      setError(
        err.response?.data?.message || "Order status update nahi hua."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "Processing":
        return "bg-yellow-100 text-yellow-700";
      case "Shipped":
        return "bg-blue-100 text-blue-700";
      case "Delivered":
        return "bg-green-100 text-green-700";
      case "Cancelled":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Manage Orders
            </h1>
            <p className="mt-2 text-gray-500">
              View customer orders and manage their status.
            </p>
          </div>

          <div className="flex gap-3">
            <Link
              to="/admin"
              className="rounded-lg border border-gray-300 bg-white px-5 py-3 font-semibold text-gray-700 hover:bg-gray-50"
            >
              Dashboard
            </Link>

            <button
              onClick={fetchOrders}
              className="rounded-lg bg-orange-500 px-5 py-3 font-semibold text-white hover:bg-orange-600"
            >
              Refresh Orders
            </button>
          </div>
        </div>

        {/* MESSAGES */}
        {error && (
          <div className="mb-5 rounded-lg bg-red-100 p-4 text-red-700">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-5 rounded-lg bg-green-100 p-4 text-green-700">
            {success}
          </div>
        )}

        {/* TOTAL ORDERS */}
        <div className="mb-6 rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Orders</p>
          <h2 className="mt-1 text-3xl font-bold text-orange-500">
            {orders.length}
          </h2>
        </div>

        {/* ORDERS TABLE */}
        <div className="overflow-hidden rounded-xl bg-white shadow-sm">
          {loading ? (
            <div className="p-10 text-center font-semibold text-orange-500">
              Loading Orders...
            </div>
          ) : orders.length === 0 ? (
            <div className="p-10 text-center text-gray-500">
              No orders found.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[950px] text-left">
                <thead className="bg-gray-100 text-sm uppercase text-gray-600">
                  <tr>
                    <th className="px-5 py-4">Order ID</th>
                    <th className="px-5 py-4">Customer</th>
                    <th className="px-5 py-4">Date</th>
                    <th className="px-5 py-4">Amount</th>
                    <th className="px-5 py-4">Payment</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Details</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {orders.map((order) => (
                    <tr key={order._id} className="hover:bg-gray-50">
                      <td className="px-5 py-4 font-semibold text-gray-800">
                        {order._id.slice(-8)}
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-semibold text-gray-800">
                          {order.user?.name || "Customer"}
                        </p>
                        <p className="text-sm text-gray-500">
                          {order.user?.email || ""}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {new Date(order.createdAt).toLocaleDateString("en-IN")}
                      </td>

                      <td className="px-5 py-4 font-semibold text-gray-800">
                        ₹{order.totalAmount}
                      </td>

                      <td className="px-5 py-4">
                        <p className="text-sm font-medium text-gray-700">
                          {order.paymentMethod}
                        </p>
                        <p className="text-xs text-gray-500">
                          {order.paymentStatus}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <select
                          value={order.orderStatus}
                          disabled={
                            updatingId === order._id ||
                            order.orderStatus === "Cancelled"
                          }
                          onChange={(e) =>
                            handleStatusChange(order._id, e.target.value)
                          }
                          className={`rounded-lg px-3 py-2 text-sm font-semibold outline-none ${getStatusStyle(
                            order.orderStatus
                          )}`}
                        >
                          <option value="Processing">Processing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>

                        {updatingId === order._id && (
                          <p className="mt-1 text-xs text-gray-500">
                            Updating...
                          </p>
                        )}
                      </td>

                      <td className="px-5 py-4">
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="rounded-lg bg-orange-100 px-3 py-2 text-sm font-semibold text-orange-700 hover:bg-orange-200"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* ORDER DETAILS MODAL */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-8 w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl">

            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-800">
                Order Details
              </h2>

              <button
                onClick={() => setSelectedOrder(null)}
                className="text-2xl text-gray-500 hover:text-red-500"
              >
                &times;
              </button>
            </div>

            <div className="mb-5 grid grid-cols-1 gap-3 rounded-lg bg-gray-50 p-4 sm:grid-cols-2">
              <p>
                <span className="font-semibold">Order ID:</span>{" "}
                {selectedOrder._id}
              </p>

              <p>
                <span className="font-semibold">Customer:</span>{" "}
                {selectedOrder.user?.name || "Customer"}
              </p>

              <p>
                <span className="font-semibold">Total:</span>{" "}
                ₹{selectedOrder.totalAmount}
              </p>

              <p>
                <span className="font-semibold">Status:</span>{" "}
                {selectedOrder.orderStatus}
              </p>
            </div>

            <h3 className="mb-3 text-lg font-bold text-gray-800">
              Ordered Products
            </h3>

            <div className="space-y-3">
              {selectedOrder.orderItems?.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between gap-3 rounded-lg border border-gray-200 p-3"
                >
                  <div>
                    <p className="font-semibold text-gray-800">
                      {item.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      Quantity: {item.quantity}
                      {item.size ? ` | Size: ${item.size}` : ""}
                    </p>
                  </div>

                  <p className="font-semibold text-gray-800">
                    ₹{item.price * item.quantity}
                  </p>
                </div>
              ))}
            </div>

            <h3 className="mb-3 mt-6 text-lg font-bold text-gray-800">
              Shipping Address
            </h3>

            <div className="rounded-lg bg-gray-50 p-4 text-sm leading-6 text-gray-700">
              <p>{selectedOrder.shippingAddress?.name}</p>
              <p>{selectedOrder.shippingAddress?.phone}</p>
              <p>{selectedOrder.shippingAddress?.address}</p>
              <p>
                {selectedOrder.shippingAddress?.city} -{" "}
                {selectedOrder.shippingAddress?.pincode}
              </p>
            </div>

            <button
              onClick={() => setSelectedOrder(null)}
              className="mt-6 w-full rounded-lg bg-orange-500 py-3 font-semibold text-white hover:bg-orange-600"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default AllOrders;
