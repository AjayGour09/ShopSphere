
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function AddProduct() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image: "",
    brand: "ShopSphere",
    stock: "",
    sizes: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [imageError, setImageError] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "image") {
      setImageError(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    try {
      setLoading(true);

      const productData = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
        sizes: form.sizes
          .split(",")
          .map((size) => size.trim())
          .filter(Boolean),
      };

      const response = await api.post(
        "/admin/products",
        productData
      );

      setSuccess(
        response.data.message || "Product added successfully!"
      );

      setForm({
        name: "",
        description: "",
        price: "",
        category: "",
        image: "",
        brand: "ShopSphere",
        stock: "",
        sizes: "",
      });

      setImageError(false);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to add product. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-100 sm:px-4 sm:text-base";

  return (
    <div className="min-h-screen bg-gray-100 px-3 py-6 sm:px-6 sm:py-10">

      <div className="mx-auto w-full max-w-3xl rounded-xl bg-white p-4 shadow-lg sm:rounded-2xl sm:p-6 md:p-10">

        {/* Header */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4 sm:mb-8">

          <div>
            <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">
              Add New Product
            </h1>

            <p className="mt-2 text-sm text-gray-500 sm:text-base">
              Enter product details below.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/admin")}
            className="rounded-lg bg-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-300 sm:text-base"
          >
            ← Back
          </button>

        </div>

        {/* Error Message */}
        {error && (
          <div
            role="alert"
            className="mb-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div
            role="status"
            className="mb-5 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700"
          >
            {success}
          </div>
        )}

        {/* Product Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Product Name */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700 sm:text-base">
              Product Name
            </label>

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Example: Men Casual Shirt"
              className={inputClass}
              maxLength={200}
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700 sm:text-base">
              Description
            </label>

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Enter product description"
              rows={4}
              className={`${inputClass} resize-y`}
              required
            />
          </div>

          {/* Price and Stock */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700 sm:text-base">
                Price (₹)
              </label>

              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                placeholder="999"
                min="0"
                step="0.01"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700 sm:text-base">
                Stock
              </label>

              <input
                type="number"
                name="stock"
                value={form.stock}
                onChange={handleChange}
                placeholder="20"
                min="0"
                step="1"
                className={inputClass}
                required
              />
            </div>

          </div>

          {/* Category and Brand */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700 sm:text-base">
                Category
              </label>

              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className={inputClass}
                required
              >
                <option value="">Select Category</option>
                <option value="Men">Men</option>
                <option value="Women">Women</option>
                <option value="Shoes">Shoes</option>
                <option value="Watches">Watches</option>
                <option value="Accessories">Accessories</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700 sm:text-base">
                Brand
              </label>

              <input
                type="text"
                name="brand"
                value={form.brand}
                onChange={handleChange}
                placeholder="Enter brand name"
                className={inputClass}
              />
            </div>

          </div>

          {/* Product Image URL */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700 sm:text-base">
              Product Image URL
            </label>

            <input
              type="url"
              name="image"
              value={form.image}
              onChange={handleChange}
              placeholder="https://example.com/product.jpg"
              className={inputClass}
              required
            />
          </div>

          {/* Image Preview */}
          {form.image && (
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-3 sm:p-4">

              <p className="mb-3 text-sm font-semibold text-gray-700">
                Image Preview
              </p>

              {!imageError ? (
                <img
                  src={form.image}
                  alt="Product preview"
                  className="h-40 w-full max-w-xs rounded-lg border bg-white object-contain sm:h-48"
                  onError={() => setImageError(true)}
                />
              ) : (
                <p className="text-sm text-red-500">
                  Unable to load image. Please check the image URL.
                </p>
              )}

            </div>
          )}

          {/* Available Sizes */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700 sm:text-base">
              Available Sizes
            </label>

            <input
              type="text"
              name="sizes"
              value={form.sizes}
              onChange={handleChange}
              placeholder="S, M, L, XL"
              className={inputClass}
            />

            <p className="mt-2 text-xs text-gray-500 sm:text-sm">
              Enter sizes separated by commas.
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-orange-500 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:text-base"
          >
            {loading ? "Adding Product..." : "Add Product"}
          </button>

        </form>

      </div>
    </div>
  );
}

export default AddProduct;
