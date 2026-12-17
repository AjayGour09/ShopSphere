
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
      setOrders(ordersResponse.data.data.slice(0, 5));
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

  const cards = [
    {
      title: "Total Users",
      value: stats.totalUsers,
      icon: "👥",
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Total Orders",
      value: stats.totalOrders,
      icon: "📦",
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Pending Orders",
      value: stats.pendingOrders,
      icon: "⏳",
      color: "bg-yellow-100 text-yellow-700",
    },
    {
      title: "Revenue",
      value: `₹${stats.totalRevenue}`,
      icon: "💰",
      color: "bg-green-100 text-green-600",
    },
  ];

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="font-semibold text-orange-500">
          Loading Admin Dashboard...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="px-4 py-20 text-center">
        <p className="text-red-500">{error}</p>
        <button
          onClick={fetchDashboard}
          className="mt-5 rounded-lg bg-orange-500 px-5 py-2 text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="mx-auto max-w-7xl">

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">
              Admin Dashboard
            </h1>
            <p className="mt-2 text-gray-500">
              Welcome to ShopSphere Admin Panel.
            </p>
          </div>

          <button
            onClick={fetchDashboard}
            className="rounded-lg bg-orange-500 px-5 py-3 font-semibold text-white hover:bg-orange-600"
          >
            Refresh Dashboard
          </button>
        </div>

        {/* Statistics Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => (
            <div
              key={card.title}
              className="rounded-2xl bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    {card.title}
                  </p>

                  <h2 className="mt-3 text-3xl font-extrabold text-gray-900">
                    {card.value}
                  </h2>
                </div>

                <div className={`flex h-14 w-14 items-center justify-center rounded-xl text-2xl ${card.color}`}>
                  {card.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Links */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <Link
            to="/admin/orders"
            className="rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-md"
          >
            <h2 className="text-xl font-bold text-gray-900">
              Manage Orders →
            </h2>
            <p className="mt-2 text-gray-500">
              View customer orders and update their status.
            </p>
          </Link>

          <Link
            to="/admin/products"
            className="rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-md"
          >
            <h2 className="text-xl font-bold text-gray-900">
              Manage Products →
            </h2>
            <p className="mt-2 text-gray-500">
              Add, edit and delete products.
            </p>
          </Link>
        </div>

        {/* Recent Orders */}
        <div className="mt-8 overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b p-6">
            <h2 className="text-xl font-bold text-gray-900">
              Recent Orders
            </h2>

            <Link
              to="/admin/orders"
              className="font-semibold text-orange-500 hover:text-orange-600"
            >
              View All
            </Link>
          </div>

          {orders.length === 0 ? (
            <p className="p-8 text-center text-gray-500">
              No orders available.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left">
                <thead className="bg-gray-50 text-sm text-gray-500">
                  <tr>
                    <th className="px-6 py-4">Order ID</th>
                    <th className="px-6 py-4">Customer</th>
                    <th className="px-6 py-4">Amount</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {orders.map((order) => (
                    <tr key={order._id} className="border-t">
                      <td className="px-6 py-4 font-medium">
                        {order._id.slice(-8)}
                      </td>

                      <td className="px-6 py-4">
                        {order.user?.name || "Customer"}
                      </td>

                      <td className="px-6 py-4 font-semibold">
                        ₹{order.totalAmount}
                      </td>

                      <td className="px-6 py-4">
                        {order.orderStatus}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;
