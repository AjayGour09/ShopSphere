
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

  // PAGINATION
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);

  const limit = 50;

  // FETCH PRODUCTS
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

  // GET UNIQUE CATEGORIES
  const categories = [
    "All",
    ...new Set(
      products
        .map((product) => product.category)
        .filter(Boolean)
    ),
  ];

  // FILTER PRODUCTS
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          (product) => product.category === selectedCategory
        );

  // INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setEditingProduct((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // UPDATE PRODUCT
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

  // DELETE PRODUCT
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

      // Agar current page empty ho gaya, previous page par jao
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

  // PAGE CHANGE
  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages || page === currentPage) {
      return;
    }

    setCurrentPage(page);
  };

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Manage Products
            </h1>
            <p className="mt-2 text-gray-500">
              Manage all products in your ShopSphere store.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/admin"
              className="rounded-lg border border-gray-300 bg-white px-5 py-3 font-semibold text-gray-700 hover:bg-gray-50"
            >
              Dashboard
            </Link>

            <Link
              to="/admin/products/add"
              className="rounded-lg bg-orange-500 px-5 py-3 font-semibold text-white hover:bg-orange-600"
            >
              + Add Product
            </Link>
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

        {/* PRODUCT COUNT */}
        <div className="mb-6 rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">
            Total Products
          </p>

          <h2 className="mt-1 text-3xl font-bold text-orange-500">
            {totalProducts}
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Page {currentPage} of {totalPages}
          </p>
        </div>

        {/* CATEGORY FILTER */}
        <div className="mb-6 rounded-xl bg-white p-5 shadow-sm">
          <label className="mb-2 block font-semibold text-gray-700">
            Filter Products by Category
          </label>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-500 sm:w-80"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          <p className="mt-2 text-sm text-gray-500">
            Showing {filteredProducts.length} products on this page
          </p>
        </div>

        {/* PRODUCTS TABLE */}
        <div className="overflow-hidden rounded-xl bg-white shadow-sm">
          {loading ? (
            <div className="p-10 text-center font-semibold text-orange-500">
              Loading Products...
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="p-10 text-center text-gray-500">
              {products.length === 0
                ? "No products available."
                : "No products found in this category on this page."}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left">
                <thead className="bg-gray-100 text-sm uppercase text-gray-600">
                  <tr>
                    <th className="px-6 py-4">Product</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Price</th>
                    <th className="px-6 py-4">Stock</th>
                    <th className="px-6 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filteredProducts.map((product) => (
                    <tr key={product._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-14 w-14 rounded-lg object-cover"
                            onError={(e) => {
                              e.currentTarget.style.display = "none";
                            }}
                          />

                          <div>
                            <p className="font-semibold text-gray-800">
                              {product.name}
                            </p>

                            <p className="text-sm text-gray-500">
                              {product.brand}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-gray-600">
                        {product.category}
                      </td>

                      <td className="px-6 py-4 font-semibold text-gray-800">
                        ₹{product.price}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-sm font-semibold ${
                            product.stock > 0
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {product.stock}
                        </span>
                      </td>

                      <td className="px-6 py-4">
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
                            className="rounded-lg bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-200"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => handleDelete(product._id)}
                            className="rounded-lg bg-red-100 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-200"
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

        {/* PAGINATION */}
        {!loading && totalPages > 1 && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-600">
              Page {currentPage} of {totalPages} · {totalProducts} total products
            </p>

            <div className="flex items-center gap-3">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="rounded-lg border border-gray-300 px-5 py-2 font-semibold text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              <span className="font-semibold text-orange-500">
                {currentPage}
              </span>

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="rounded-lg bg-orange-500 px-5 py-2 font-semibold text-white hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* EDIT PRODUCT MODAL */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-8 w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl">

            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-800">
                Edit Product
              </h2>

              <button
                onClick={() => setEditingProduct(null)}
                className="text-2xl text-gray-500 hover:text-red-500"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleUpdate} className="space-y-4">

              <div>
                <label className="mb-1 block font-medium text-gray-700">
                  Product Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={editingProduct.name || ""}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="mb-1 block font-medium text-gray-700">
                  Description
                </label>

                <textarea
                  name="description"
                  value={editingProduct.description || ""}
                  onChange={handleChange}
                  required
                  rows="3"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-500"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-medium text-gray-700">
                    Price
                  </label>

                  <input
                    type="number"
                    name="price"
                    value={editingProduct.price ?? ""}
                    onChange={handleChange}
                    min="0"
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="mb-1 block font-medium text-gray-700">
                    Stock
                  </label>

                  <input
                    type="number"
                    name="stock"
                    value={editingProduct.stock ?? ""}
                    onChange={handleChange}
                    min="0"
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-medium text-gray-700">
                    Category
                  </label>

                  <input
                    type="text"
                    name="category"
                    value={editingProduct.category || ""}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="mb-1 block font-medium text-gray-700">
                    Brand
                  </label>

                  <input
                    type="text"
                    name="brand"
                    value={editingProduct.brand || ""}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block font-medium text-gray-700">
                  Image URL
                </label>

                <input
                  type="text"
                  name="image"
                  value={editingProduct.image || ""}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="mb-1 block font-medium text-gray-700">
                  Sizes
                </label>

                <input
                  type="text"
                  name="sizes"
                  value={editingProduct.sizes || ""}
                  onChange={handleChange}
                  placeholder="S, M, L, XL"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="rounded-lg border border-gray-300 px-5 py-3 font-semibold text-gray-700 hover:bg-gray-100"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white hover:bg-orange-600 disabled:opacity-50"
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
