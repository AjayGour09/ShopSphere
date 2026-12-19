
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [editingProduct, setEditingProduct] = useState(null);
  const [saving, setSaving] = useState(false);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);

  const limit = 50;

  // Fetch Products
  const fetchProducts = async (page = currentPage) => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get(
        `/admin/products?page=${page}&limit=${limit}`
      );

      const productData = response.data?.data;

      if (!Array.isArray(productData)) {
        throw new Error("Invalid products response.");
      }

      setProducts(productData);

      setCurrentPage(
        response.data.pagination?.currentPage || page
      );

      setTotalPages(
        response.data.pagination?.totalPages || 1
      );

      setTotalProducts(
        response.data.pagination?.totalProducts ?? productData.length
      );

    } catch (err) {
      console.error("Fetch products error:", err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Products load nahi ho paaye."
      );

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts(currentPage);
  }, [currentPage]);

  // Get Unique Categories
  const categories = [
    "All",
    ...new Set(
      products
        .map((product) => product.category)
        .filter(Boolean)
    ),
  ];

  // Filter Products
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          (product) => product.category === selectedCategory
        );

  // Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setEditingProduct((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Update Product
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const updatedData = {
        ...editingProduct,
        price: Number(editingProduct.price),
        stock: Number(editingProduct.stock),
        sizes:
          typeof editingProduct.sizes === "string"
            ? editingProduct.sizes
                .split(",")
                .map((size) => size.trim())
                .filter(Boolean)
            : editingProduct.sizes,
      };

      const response = await api.put(
        `/admin/products/${editingProduct._id}`,
        updatedData
      );

      const updatedProduct = response.data.data;

      setProducts((previous) =>
        previous.map((product) =>
          product._id === editingProduct._id
            ? updatedProduct
            : product
        )
      );

      setEditingProduct(null);
      setSuccess("Product successfully updated!");

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Product update nahi ho paaya."
      );

    } finally {
      setSaving(false);
    }
  };

  // Delete Product
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Kya aap sach mein ye product delete karna chahte ho?"
    );

    if (!confirmDelete) return;

    try {
      setError("");
      setSuccess("");

      await api.delete(`/admin/products/${id}`);

      setProducts((previous) =>
        previous.filter((product) => product._id !== id)
      );

      setTotalProducts((previous) => Math.max(0, previous - 1));

      setSuccess("Product successfully deleted!");

      if (products.length === 1 && currentPage > 1) {
        setCurrentPage((previous) => previous - 1);
      } else {
        fetchProducts(currentPage);
      }

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Product delete nahi ho paaya."
      );
    }
  };

  // Page Change
  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages || page === currentPage) {
      return;
    }

    setCurrentPage(page);
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">

      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
              Manage Products
            </h1>

            <p className="mt-2 text-sm sm:text-base text-gray-500">
              Manage all products in your ShopSphere store.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">

            <Link
              to="/admin"
              className="rounded-lg border border-gray-300 bg-white px-5 py-3 text-center text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
            >
              Dashboard
            </Link>

            <Link
              to="/admin/products/add"
              className="rounded-lg bg-orange-500 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-orange-600"
            >
              + Add Product
            </Link>

          </div>
        </div>

        {/* Messages */}
        {error && (
          <div className="mb-5 flex items-start justify-between gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <span>{error}</span>

            <button
              onClick={() => setError("")}
              className="font-bold text-red-700"
            >
              ✕
            </button>
          </div>
        )}

        {success && (
          <div className="mb-5 flex items-start justify-between gap-3 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700">
            <span>{success}</span>

            <button
              onClick={() => setSuccess("")}
              className="font-bold text-green-700"
            >
              ✕
            </button>
          </div>
        )}

        {/* Product Count */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">

          <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">
              Total Products
            </p>

            <h2 className="mt-2 text-3xl font-bold text-orange-500">
              {totalProducts.toLocaleString("en-IN")}
            </h2>
          </div>

          <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">
              Current Page
            </p>

            <h2 className="mt-2 text-3xl font-bold text-gray-800">
              {currentPage}
              <span className="text-lg text-gray-400">
                {" "}/ {totalPages}
              </span>
            </h2>
          </div>

        </div>

        {/* Category Filter */}
        <div className="mb-6 rounded-xl border border-gray-100 bg-white p-4 sm:p-5 shadow-sm">

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <h2 className="font-semibold text-gray-800">
                Filter Products
              </h2>

              <p className="mt-1 text-xs sm:text-sm text-gray-500">
                Select a category to filter products.
              </p>
            </div>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-orange-500 sm:w-64"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

          </div>

          <p className="mt-3 text-xs text-gray-500">
            Showing {filteredProducts.length} products on this page
          </p>

        </div>

        {/* Products Table */}
        <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">

          {loading ? (

            <div className="flex flex-col items-center justify-center p-12 text-orange-500">
              <div className="mb-3 h-8 w-8 animate-spin rounded-full border-4 border-orange-200 border-t-orange-500" />

              <p className="font-semibold">
                Loading Products...
              </p>
            </div>

          ) : filteredProducts.length === 0 ? (

            <div className="p-10 text-center text-gray-500">
              {products.length === 0
                ? "No products available."
                : "No products found in this category on this page."}
            </div>

          ) : (

            <div className="overflow-x-auto">

              <table className="w-full min-w-[800px] text-left">

                <thead className="bg-gray-100 text-xs uppercase tracking-wide text-gray-600">

                  <tr>
                    <th className="px-5 py-4">Product</th>
                    <th className="px-5 py-4">Category</th>
                    <th className="px-5 py-4">Price</th>
                    <th className="px-5 py-4">Stock</th>
                    <th className="px-5 py-4">Actions</th>
                  </tr>

                </thead>

                <tbody className="divide-y divide-gray-100">

                  {filteredProducts.map((product) => (

                    <tr
                      key={product._id}
                      className="transition hover:bg-orange-50/40"
                    >

                      {/* Product */}
                      <td className="px-5 py-4">

                        <div className="flex items-center gap-3">

                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-14 w-14 shrink-0 rounded-lg bg-gray-100 object-cover"
                            onError={(e) => {
                              e.currentTarget.style.display = "none";
                            }}
                          />

                          <div className="max-w-xs">
                            <p className="line-clamp-2 font-semibold text-gray-800">
                              {product.name}
                            </p>

                            <p className="mt-1 text-xs text-gray-500">
                              {product.brand}
                            </p>
                          </div>

                        </div>

                      </td>

                      {/* Category */}
                      <td className="px-5 py-4 text-sm text-gray-600">
                        {product.category}
                      </td>

                      {/* Price */}
                      <td className="px-5 py-4 text-sm font-semibold text-gray-800">
                        ₹{Number(product.price).toLocaleString("en-IN")}
                      </td>

                      {/* Stock */}
                      <td className="px-5 py-4">

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            product.stock > 0
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {product.stock}
                        </span>

                      </td>

                      {/* Actions */}
                      <td className="px-5 py-4">

                        <div className="flex gap-2">

                          <button
                            onClick={() =>
                              setEditingProduct({
                                ...product,
                                sizes: Array.isArray(product.sizes)
                                  ? product.sizes.join(", ")
                                  : "",
                              })
                            }
                            className="rounded-lg bg-blue-100 px-4 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-200"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => handleDelete(product._id)}
                            className="rounded-lg bg-red-100 px-4 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-200"
                          >
                            Delete
                          </button>

                        </div>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </div>

        {/* Pagination */}
        {!loading && totalPages > 1 && (

          <div className="mt-6 flex flex-col gap-4 rounded-xl border border-gray-100 bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5 shadow-sm">

            <p className="text-center text-sm text-gray-600 sm:text-left">
              Page {currentPage} of {totalPages}
              {" · "}
              {totalProducts} total products
            </p>

            <div className="flex items-center justify-center gap-3">

              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40 sm:px-5"
              >
                Previous
              </button>

              <span className="min-w-8 text-center font-bold text-orange-500">
                {currentPage}
              </span>

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-40 sm:px-5"
              >
                Next
              </button>

            </div>

          </div>

        )}

      </div>

      {/* Edit Product Modal */}
      {editingProduct && (

        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-3 sm:p-5"
          onClick={() => {
            if (!saving) setEditingProduct(null);
          }}
        >

          <div
            className="my-auto w-full max-w-2xl rounded-2xl bg-white p-4 shadow-2xl sm:p-6 md:p-8"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Modal Header */}
            <div className="mb-6 flex items-center justify-between gap-3">

              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
                  Edit Product
                </h2>

                <p className="mt-1 text-xs sm:text-sm text-gray-500">
                  Update product information.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                disabled={saving}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-100 text-2xl text-gray-500 transition hover:bg-red-100 hover:text-red-500 disabled:opacity-50"
                aria-label="Close edit product modal"
              >
                &times;
              </button>

            </div>

            {/* Edit Form */}
            <form
              onSubmit={handleUpdate}
              className="max-h-[70vh] space-y-4 overflow-y-auto pr-1"
            >

              {/* Product Name */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Product Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={editingProduct.name || ""}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />
              </div>

              {/* Description */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Description
                </label>

                <textarea
                  name="description"
                  value={editingProduct.description || ""}
                  onChange={handleChange}
                  required
                  rows={3}
                  className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />
              </div>

              {/* Price and Stock */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Price
                  </label>

                  <input
                    type="number"
                    name="price"
                    value={editingProduct.price ?? ""}
                    onChange={handleChange}
                    min="0"
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Stock
                  </label>

                  <input
                    type="number"
                    name="stock"
                    value={editingProduct.stock ?? ""}
                    onChange={handleChange}
                    min="0"
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                  />
                </div>

              </div>

              {/* Category and Brand */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Category
                  </label>

                  <input
                    type="text"
                    name="category"
                    value={editingProduct.category || ""}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Brand
                  </label>

                  <input
                    type="text"
                    name="brand"
                    value={editingProduct.brand || ""}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                  />
                </div>

              </div>

              {/* Image URL */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Image URL
                </label>

                <input
                  type="text"
                  name="image"
                  value={editingProduct.image || ""}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />
              </div>

              {/* Sizes */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Sizes
                </label>

                <input
                  type="text"
                  name="sizes"
                  value={editingProduct.sizes || ""}
                  onChange={handleChange}
                  placeholder="S, M, L, XL"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />
              </div>

              {/* Buttons */}
              <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">

                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  disabled={saving}
                  className="rounded-lg border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default ManageProducts;
