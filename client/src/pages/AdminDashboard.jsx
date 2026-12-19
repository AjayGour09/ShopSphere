
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalOrders: 0,
    totalRevenue: 0,
    pendingOrders: 0,
  });

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const [statsResponse, ordersResponse] = await Promise.all([
        api.get("/admin/dashboard"),
        api.get("/admin/orders"),
      ]);

      setStats(statsResponse.data.data);

      setOrders(
        Array.isArray(ordersResponse.data.data)
          ? ordersResponse.data.data.slice(0, 5)
          : []
      );
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to load admin dashboard."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(Number(amount) || 0);
  };

  const cards = [
    {
      title: "Total Users",
      value: stats.totalUsers,
      icon: "👥",
      color: "bg-blue-50 text-blue-600",
      border: "border-blue-100",
    },
    {
      title: "Total Orders",
      value: stats.totalOrders,
      icon: "📦",
      color: "bg-purple-50 text-purple-600",
      border: "border-purple-100",
    },
    {
      title: "Pending Orders",
      value: stats.pendingOrders,
      icon: "⏳",
      color: "bg-yellow-50 text-yellow-600",
      border: "border-yellow-100",
    },
    {
      title: "Total Revenue",
      value: formatCurrency(stats.totalRevenue),
      icon: "💰",
      color: "bg-green-50 text-green-600",
      border: "border-green-100",
    },
  ];

  const getStatusStyle = (status) => {
    const normalizedStatus = status?.toLowerCase();

    switch (normalizedStatus) {
      case "delivered":
        return "bg-green-100 text-green-700";

      case "pending":
        return "bg-yellow-100 text-yellow-700";

      case "processing":
        return "bg-blue-100 text-blue-700";

      case "shipped":
        return "bg-purple-100 text-purple-700";

      case "cancelled":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  // Loading Screen
  if (loading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-gray-50">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-orange-200 border-t-orange-500" />

        <p className="font-semibold text-gray-600">
          Loading Admin Dashboard...
        </p>
      </div>
    );
  }

  // Error Screen
  if (error) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <div className="mb-4 text-5xl">⚠️</div>

        <h2 className="text-xl font-bold text-gray-800">
          Something went wrong
        </h2>

        <p className="mt-2 max-w-md text-sm text-red-500">
          {error}
        </p>

        <button
          onClick={fetchDashboard}
          className="mt-5 rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-3 py-6 sm:px-6 sm:py-8 lg:px-8">

      <div className="mx-auto max-w-7xl">

        {/* Dashboard Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-orange-500">
              ShopSphere Management
            </p>

            <h1 className="text-2xl font-extrabold text-gray-900 sm:text-3xl lg:text-4xl">
              Admin Dashboard
            </h1>

            <p className="mt-2 text-sm text-gray-500 sm:text-base">
              Welcome to your ShopSphere Admin Panel.
            </p>
          </div>

          <button
            onClick={fetchDashboard}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600 active:scale-95 sm:w-auto sm:text-base"
          >
            <span>↻</span>
            Refresh Dashboard
          </button>

        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">

          {cards.map((card) => (
            <div
              key={card.title}
              className={`group rounded-2xl border ${card.border} bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6`}
            >

              <div className="flex items-center justify-between gap-3">

                <div className="min-w-0">

                  <p className="text-sm font-medium text-gray-500">
                    {card.title}
                  </p>

                  <h2 className="mt-3 break-words text-2xl font-extrabold text-gray-900 sm:text-3xl">
                    {card.value}
                  </h2>

                </div>

                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl transition group-hover:scale-110 sm:h-14 sm:w-14 ${card.color}`}
                >
                  {card.icon}
                </div>

              </div>

            </div>
          ))}

        </div>

        {/* Quick Links */}
        <div className="mt-8">

          <div className="mb-4">
            <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
              Quick Actions
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Manage your store from here.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

            {/* Manage Orders */}
            <Link
              to="/admin/orders"
              className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg sm:p-6"
            >

              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-2xl">
                📦
              </div>

              <h3 className="text-lg font-bold text-gray-900 transition group-hover:text-orange-500 sm:text-xl">
                Manage Orders →
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                View customer orders, check order details and update their status.
              </p>

            </Link>

            {/* Manage Products */}
            <Link
              to="/admin/products"
              className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg sm:p-6"
            >

              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl">
                🛍️
              </div>

              <h3 className="text-lg font-bold text-gray-900 transition group-hover:text-orange-500 sm:text-xl">
                Manage Products →
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Add new products, edit existing products and manage inventory.
              </p>

            </Link>

          </div>

        </div>

        {/* Recent Orders */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

          {/* Section Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-4 py-5 sm:px-6">

            <div>
              <h2 className="text-lg font-bold text-gray-900 sm:text-xl">
                Recent Orders
              </h2>

              <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                Latest 5 customer orders
              </p>
            </div>

            <Link
              to="/admin/orders"
              className="text-sm font-semibold text-orange-500 transition hover:text-orange-600"
            >
              View All →
            </Link>

          </div>

          {/* Empty State */}
          {orders.length === 0 ? (
            <div className="px-4 py-12 text-center">

              <div className="mb-3 text-4xl">📭</div>

              <p className="font-semibold text-gray-700">
                No orders available.
              </p>

              <p className="mt-1 text-sm text-gray-500">
                Customer orders will appear here.
              </p>

            </div>
          ) : (

            /* Orders Table */
            <div className="overflow-x-auto">

              <table className="w-full min-w-[600px] text-left">

                <thead className="bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-500 sm:text-sm">

                  <tr>
                    <th className="px-4 py-4 sm:px-6">
                      Order ID
                    </th>

                    <th className="px-4 py-4 sm:px-6">
                      Customer
                    </th>

                    <th className="px-4 py-4 sm:px-6">
                      Amount
                    </th>

                    <th className="px-4 py-4 sm:px-6">
                      Status
                    </th>
                  </tr>

                </thead>

                <tbody className="divide-y divide-gray-100">

                  {orders.map((order) => (
                    <tr
                      key={order._id}
                      className="transition hover:bg-gray-50"
                    >

                      <td className="whitespace-nowrap px-4 py-4 text-sm font-semibold text-gray-800 sm:px-6">
                        #{order._id.slice(-8)}
                      </td>

                      <td className="px-4 py-4 text-sm text-gray-700 sm:px-6">
                        {order.user?.name || "Customer"}
                      </td>

                      <td className="whitespace-nowrap px-4 py-4 text-sm font-bold text-gray-900 sm:px-6">
                        {formatCurrency(order.totalAmount)}
                      </td>

                      <td className="px-4 py-4 sm:px-6">

                        <span
                          className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(order.orderStatus)}`}
                        >
                          {order.orderStatus || "Unknown"}
                        </span>

                      </td>

                    </tr>
                  ))}

                </tbody>

              </table>

            </div>

          )}

        </div>

        {/* Footer Note */}
        <div className="mt-6 text-center text-xs text-gray-400">
          ShopSphere Admin Panel © 2026
        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;
