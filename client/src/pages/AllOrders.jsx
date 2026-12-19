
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

      setOrders(
        Array.isArray(response.data.data)
          ? response.data.data
          : []
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Orders could not be loaded."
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

      setSelectedOrder((previous) =>
        previous?._id === orderId
          ? { ...previous, orderStatus: newStatus }
          : previous
      );

      setSuccess("Order status successfully updated!");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Order status update failed."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // STATUS COLORS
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

  // CURRENCY FORMAT
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(Number(amount) || 0);
  };

  // CLOSE MODAL WITH ESCAPE KEY
  useEffect(() => {
    if (!selectedOrder) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedOrder(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedOrder]);

  return (
    <div className="min-h-screen bg-gray-50 px-3 py-6 sm:px-6 sm:py-8 lg:px-8">

      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-orange-500">
              ShopSphere Management
            </p>

            <h1 className="text-2xl font-extrabold text-gray-900 sm:text-3xl lg:text-4xl">
              Manage Orders
            </h1>

            <p className="mt-2 text-sm text-gray-500 sm:text-base">
              View customer orders and manage their status.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">

            <Link
              to="/admin"
              className="flex flex-1 items-center justify-center rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 sm:flex-none sm:px-5"
            >
              ← Dashboard
            </Link>

            <button
              onClick={fetchOrders}
              disabled={loading}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60 sm:flex-none sm:px-5"
            >
              ↻ Refresh Orders
            </button>

          </div>

        </div>

        {/* MESSAGES */}
        {error && (
          <div
            role="alert"
            className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            <span>{error}</span>

            <button
              onClick={() => setError("")}
              className="font-bold"
              aria-label="Dismiss error"
            >
              ×
            </button>
          </div>
        )}

        {success && (
          <div
            role="status"
            className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700"
          >
            <span>✓ {success}</span>

            <button
              onClick={() => setSuccess("")}
              className="font-bold"
              aria-label="Dismiss success message"
            >
              ×
            </button>
          </div>
        )}

        {/* TOTAL ORDERS CARD */}
        <div className="mb-6 rounded-2xl border border-orange-100 bg-white p-5 shadow-sm sm:p-6">

          <div className="flex items-center justify-between gap-4">

            <div>
              <p className="text-sm font-medium text-gray-500">
                Total Orders
              </p>

              <h2 className="mt-2 text-3xl font-extrabold text-gray-900">
                {orders.length}
              </h2>

              <p className="mt-1 text-xs text-gray-400">
                Orders received by your store
              </p>
            </div>

            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-orange-50 text-3xl">
              📦
            </div>

          </div>

        </div>

        {/* ORDERS TABLE */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

          {/* TABLE HEADER */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-4 py-5 sm:px-6">

            <div>
              <h2 className="text-lg font-bold text-gray-900 sm:text-xl">
                All Orders
              </h2>

              <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                Manage and track customer orders.
              </p>
            </div>

            <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-600">
              {orders.length} Orders
            </span>

          </div>

          {loading ? (

            <div className="flex flex-col items-center justify-center gap-3 p-12">

              <div className="h-10 w-10 animate-spin rounded-full border-4 border-orange-200 border-t-orange-500" />

              <p className="font-semibold text-gray-500">
                Loading Orders...
              </p>

            </div>

          ) : orders.length === 0 ? (

            <div className="px-4 py-14 text-center">

              <div className="mb-3 text-5xl">📭</div>

              <h3 className="font-bold text-gray-800">
                No Orders Found
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Customer orders will appear here.
              </p>

            </div>

          ) : (

            <div className="overflow-x-auto">

              <table className="w-full min-w-[950px] text-left">

                <thead className="bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-500">

                  <tr>
                    <th className="px-4 py-4 sm:px-5">
                      Order ID
                    </th>

                    <th className="px-4 py-4 sm:px-5">
                      Customer
                    </th>

                    <th className="px-4 py-4 sm:px-5">
                      Date
                    </th>

                    <th className="px-4 py-4 sm:px-5">
                      Amount
                    </th>

                    <th className="px-4 py-4 sm:px-5">
                      Payment
                    </th>

                    <th className="px-4 py-4 sm:px-5">
                      Status
                    </th>

                    <th className="px-4 py-4 sm:px-5">
                      Details
                    </th>
                  </tr>

                </thead>

                <tbody className="divide-y divide-gray-100">

                  {orders.map((order) => (

                    <tr
                      key={order._id}
                      className="transition hover:bg-gray-50"
                    >

                      {/* ORDER ID */}
                      <td className="whitespace-nowrap px-4 py-4 text-sm font-bold text-gray-800 sm:px-5">
                        #{order._id.slice(-8)}
                      </td>

                      {/* CUSTOMER */}
                      <td className="px-4 py-4 sm:px-5">

                        <p className="font-semibold text-gray-800">
                          {order.user?.name || "Customer"}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          {order.user?.email || ""}
                        </p>

                      </td>

                      {/* DATE */}
                      <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-600 sm:px-5">
                        {new Date(order.createdAt).toLocaleDateString("en-IN")}
                      </td>

                      {/* AMOUNT */}
                      <td className="whitespace-nowrap px-4 py-4 text-sm font-bold text-gray-900 sm:px-5">
                        {formatCurrency(order.totalAmount)}
                      </td>

                      {/* PAYMENT */}
                      <td className="px-4 py-4 sm:px-5">

                        <p className="text-sm font-semibold text-gray-700">
                          {order.paymentMethod || "N/A"}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          {order.paymentStatus || "N/A"}
                        </p>

                      </td>

                      {/* STATUS */}
                      <td className="px-4 py-4 sm:px-5">

                        <select
                          aria-label={`Order status for ${order._id}`}
                          value={order.orderStatus}
                          disabled={
                            updatingId === order._id ||
                            order.orderStatus === "Cancelled"
                          }
                          onChange={(e) =>
                            handleStatusChange(
                              order._id,
                              e.target.value
                            )
                          }
                          className={`rounded-lg border-0 px-3 py-2 text-xs font-bold outline-none ring-1 ring-black/5 transition focus:ring-2 focus:ring-orange-400 disabled:cursor-not-allowed disabled:opacity-60 ${getStatusStyle(
                            order.orderStatus
                          )}`}
                        >

                          <option value="Processing">
                            Processing
                          </option>

                          <option value="Shipped">
                            Shipped
                          </option>

                          <option value="Delivered">
                            Delivered
                          </option>

                          <option value="Cancelled">
                            Cancelled
                          </option>

                        </select>

                        {updatingId === order._id && (
                          <p className="mt-2 text-xs text-orange-500">
                            Updating...
                          </p>
                        )}

                      </td>

                      {/* VIEW DETAILS */}
                      <td className="px-4 py-4 sm:px-5">

                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="rounded-lg bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-600 transition hover:bg-orange-100"
                        >
                          View →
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

        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-3 backdrop-blur-sm sm:p-5"
          onClick={() => setSelectedOrder(null)}
        >

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="my-auto max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-4 shadow-2xl sm:p-6 md:p-8"
          >

            {/* MODAL HEADER */}
            <div className="mb-6 flex items-center justify-between gap-3 border-b border-gray-100 pb-4">

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-orange-500">
                  ShopSphere
                </p>

                <h2
                  id="order-modal-title"
                  className="mt-1 text-xl font-extrabold text-gray-900 sm:text-2xl"
                >
                  Order Details
                </h2>
              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                aria-label="Close order details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-100 text-2xl text-gray-500 transition hover:bg-red-100 hover:text-red-500"
              >
                &times;
              </button>

            </div>

            {/* ORDER INFORMATION */}
            <div className="mb-6 grid grid-cols-1 gap-3 rounded-xl bg-gray-50 p-4 sm:grid-cols-2">

              <div className="min-w-0">
                <p className="text-xs text-gray-500">
                  Order ID
                </p>

                <p className="mt-1 break-all text-sm font-semibold text-gray-800">
                  {selectedOrder._id}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  Customer
                </p>

                <p className="mt-1 text-sm font-semibold text-gray-800">
                  {selectedOrder.user?.name || "Customer"}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  Total Amount
                </p>

                <p className="mt-1 text-sm font-bold text-orange-600">
                  {formatCurrency(selectedOrder.totalAmount)}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  Order Status
                </p>

                <span
                  className={`mt-1 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                    selectedOrder.orderStatus
                  )}`}
                >
                  {selectedOrder.orderStatus}
                </span>
              </div>

            </div>

            {/* ORDERED PRODUCTS */}
            <h3 className="mb-3 text-base font-bold text-gray-900 sm:text-lg">
              Ordered Products
            </h3>

            <div className="space-y-3">

              {selectedOrder.orderItems?.length > 0 ? (

                selectedOrder.orderItems.map((item, index) => (

                  <div
                    key={item._id || index}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gray-100 p-3 sm:flex-nowrap"
                  >

                    <div className="min-w-0">

                      <p className="break-words text-sm font-semibold text-gray-800">
                        {item.name}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        Quantity: {item.quantity}

                        {item.size ? ` | Size: ${item.size}` : ""}
                      </p>

                    </div>

                    <p className="whitespace-nowrap text-sm font-bold text-gray-900">
                      {formatCurrency(item.price * item.quantity)}
                    </p>

                  </div>

                ))

              ) : (

                <p className="rounded-lg bg-gray-50 p-4 text-sm text-gray-500">
                  No product details available.
                </p>

              )}

            </div>

            {/* SHIPPING ADDRESS */}
            <h3 className="mb-3 mt-6 text-base font-bold text-gray-900 sm:text-lg">
              Shipping Address
            </h3>

            <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 text-sm leading-7 text-gray-700">

              <p className="font-semibold text-gray-900">
                {selectedOrder.shippingAddress?.name || "N/A"}
              </p>

              <p>
                {selectedOrder.shippingAddress?.phone || "N/A"}
              </p>

              <p className="break-words">
                {selectedOrder.shippingAddress?.address || "N/A"}
              </p>

              <p>
                {selectedOrder.shippingAddress?.city || ""}

                {selectedOrder.shippingAddress?.pincode
                  ? ` - ${selectedOrder.shippingAddress.pincode}`
                  : ""}
              </p>

            </div>

            {/* CLOSE BUTTON */}
            <button
              onClick={() => setSelectedOrder(null)}
              className="mt-6 w-full rounded-xl bg-orange-500 py-3 font-bold text-white transition hover:bg-orange-600"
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
