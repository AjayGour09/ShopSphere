
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();

  const { login, loading } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await login(formData);

      const loggedInUser = response.data.user;

      if (loggedInUser.role === "admin") {
        navigate("/admin", { replace: true });
      } else {
        navigate("/", { replace: true });
      }

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Login failed. Please try again."
      );
    }
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-gray-50 px-4 py-10 sm:px-6">

      <div className="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-5 sm:p-8 shadow-lg">

        {/* Heading */}
        <div className="mb-8 text-center">

          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-orange-100 text-2xl">
            👋
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Welcome Back!
          </h1>

          <p className="mt-2 text-sm sm:text-base text-gray-500">
            Login to your ShopSphere account
          </p>

        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email */}
          <div>

            <label className="mb-2 block text-sm sm:text-base font-medium text-gray-700">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              autoComplete="email"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm sm:text-base outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
            />

          </div>

          {/* Password */}
          <div>

            <label className="mb-2 block text-sm sm:text-base font-medium text-gray-700">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
              autoComplete="current-password"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm sm:text-base outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
            />

          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-orange-500 py-3 text-sm sm:text-base font-semibold text-white transition hover:bg-orange-600 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        {/* Register Link */}
        <p className="mt-7 text-center text-sm sm:text-base text-gray-600">

          Don't have an account?{" "}

          <Link
            to="/register"
            className="font-semibold text-orange-500 transition hover:text-orange-600 hover:underline"
          >
            Register
          </Link>

        </p>

        {/* Back to Shopping */}
        <div className="mt-5 border-t border-gray-100 pt-5 text-center">

          <Link
            to="/products"
            className="text-sm text-gray-500 transition hover:text-orange-500"
          >
            ← Continue Shopping
          </Link>

        </div>

      </div>
    </div>
  );
}

export default Login;
