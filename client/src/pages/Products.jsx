
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import api from "../services/api";
import ProductCard from "../components/ProductCard";

const categories = [
  "All",
  "Men",
  "Women",
  "Shoes",
  "Watches",
  "Bags",
  "Kids",
  "Mobiles",
  "Electronics",
  "Home & Kitchen",
  "Beauty",
  "Sports",
  "Books",
  "Furniture",
  "Toys",
  "Grocery",
];

const sortOptions = [
  { value: "newest", label: "Newest First" },
  { value: "low", label: "Price: Low to High" },
  { value: "high", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
  { value: "popular", label: "Most Reviewed" },
];

function Products() {
  const { category } = useParams();

  const [products, setProducts] = useState([]);

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [sort, setSort] = useState("newest");
  const [brand, setBrand] = useState("");

  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const [minRating, setMinRating] = useState("");
  const [inStock, setInStock] = useState("");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const decodedCategory = category
    ? decodeURIComponent(category)
    : "";

  const selectedCategory =
    decodedCategory.toLowerCase() || "all";

  const validCategory = categories.some(
    (item) => item.toLowerCase() === selectedCategory
  );

  const heading = decodedCategory
    ? decodedCategory
        .replace(/-/g, " ")
        .replace(/\b\w/g, (letter) => letter.toUpperCase())
    : "All Products";

  // Search debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  // Reset page when filters change
  useEffect(() => {
    setPage(1);
  }, [
    debouncedSearch,
    category,
    sort,
    brand,
    minPrice,
    maxPrice,
    minRating,
    inStock,
  ]);

  // Fetch products
  useEffect(() => {
    if (!validCategory) return;

    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/products", {
          params: {
            search: debouncedSearch,
            category: selectedCategory,
            brand,
            minPrice,
            maxPrice,
            minRating,
            inStock,
            sort,
            page,
            limit: 12,
          },
        });

        setProducts(response.data.data || []);

        setTotalProducts(
          response.data.pagination?.totalProducts || 0
        );

        setTotalPages(
          response.data.pagination?.totalPages || 1
        );
      } catch (error) {
        console.error("Products Fetch Error:", error);

        setError(
          error.response?.data?.message ||
            "Unable to load products. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [
    debouncedSearch,
    selectedCategory,
    brand,
    minPrice,
    maxPrice,
    minRating,
    inStock,
    sort,
    page,
    validCategory,
  ]);

  // Clear all filters
  const clearFilters = () => {
    setSearch("");
    setBrand("");
    setMinPrice("");
    setMaxPrice("");
    setMinRating("");
    setInStock("");
    setSort("newest");
    setPage(1);
  };

  // Invalid Category
  if (!validCategory) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <div className="mb-4 text-5xl">🛍️</div>

        <h2 className="text-2xl font-bold text-gray-800">
          Category Not Found
        </h2>

        <Link
          to="/products"
          className="mt-5 rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
        >
          View All Products
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-3 py-7 sm:px-5 sm:py-9 lg:px-8 lg:py-12">
      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="mb-6 sm:mb-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-orange-500 sm:text-sm">
            ShopSphere Collection
          </p>

          <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl lg:text-5xl">
            {heading}
          </h1>

          <p className="mt-2 text-sm text-gray-500 sm:text-base">
            Discover products from our latest collection.
          </p>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg text-gray-400">
            🔍
          </span>

          <input
            type="text"
            placeholder="Search products by name or brand..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm shadow-sm outline-none transition placeholder:text-gray-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-100 sm:text-base"
          />
        </div>

        {/* Category Filter */}
        <div className="mb-7">
          <h2 className="mb-3 text-sm font-bold text-gray-800 sm:text-base">
            Browse Categories
          </h2>

          <div className="flex gap-2 overflow-x-auto pb-3">
            {categories.map((item) => (
              <Link
                key={item}
                to={
                  item === "All"
                    ? "/products"
                    : `/products/${encodeURIComponent(item)}`
                }
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition sm:px-5 sm:text-sm ${
                  selectedCategory === item.toLowerCase()
                    ? "bg-orange-500 text-white shadow-sm"
                    : "border border-gray-200 bg-white text-gray-700 hover:border-orange-300 hover:bg-orange-50 hover:text-orange-600"
                }`}
              >
                {item}
              </Link>
            ))}
          </div>
        </div>

        {/* Advanced Filters */}
        <div className="mb-8 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5 lg:p-6">

          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
            <div>
              <h2 className="text-lg font-bold text-gray-900 sm:text-xl">
                Filter Products
              </h2>

              <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                Find products according to your preferences.
              </p>
            </div>

            <button
              onClick={clearFilters}
              className="rounded-lg border border-orange-200 px-3 py-2 text-xs font-semibold text-orange-500 transition hover:bg-orange-50 sm:px-4 sm:text-sm"
            >
              Clear All
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {/* Brand */}
            <div>
              <label className="mb-2 block text-xs font-semibold text-gray-700 sm:text-sm">
                Brand
              </label>

              <input
                type="text"
                placeholder="Enter brand name"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm outline-none transition focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-100"
              />
            </div>

            {/* Minimum Price */}
            <div>
              <label className="mb-2 block text-xs font-semibold text-gray-700 sm:text-sm">
                Minimum Price (₹)
              </label>

              <input
                type="number"
                min="0"
                placeholder="Min price"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm outline-none transition focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-100"
              />
            </div>

            {/* Maximum Price */}
            <div>
              <label className="mb-2 block text-xs font-semibold text-gray-700 sm:text-sm">
                Maximum Price (₹)
              </label>

              <input
                type="number"
                min="0"
                placeholder="Max price"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm outline-none transition focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-100"
              />
            </div>

            {/* Rating Filter */}
            <div>
              <label className="mb-2 block text-xs font-semibold text-gray-700 sm:text-sm">
                Customer Rating
              </label>

              <select
                value={minRating}
                onChange={(e) => setMinRating(e.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm outline-none transition focus:border-orange-500 focus:bg-white"
              >
                <option value="">All Ratings</option>
                <option value="4">4★ & Above</option>
                <option value="3">3★ & Above</option>
                <option value="2">2★ & Above</option>
                <option value="1">1★ & Above</option>
              </select>
            </div>

            {/* Stock Filter */}
            <div>
              <label className="mb-2 block text-xs font-semibold text-gray-700 sm:text-sm">
                Availability
              </label>

              <select
                value={inStock}
                onChange={(e) => setInStock(e.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm outline-none transition focus:border-orange-500 focus:bg-white"
              >
                <option value="">All Products</option>
                <option value="true">In Stock</option>
                <option value="false">Out of Stock</option>
              </select>
            </div>

            {/* Sorting */}
            <div>
              <label className="mb-2 block text-xs font-semibold text-gray-700 sm:text-sm">
                Sort Products
              </label>

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm outline-none transition focus:border-orange-500 focus:bg-white"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

          </div>
        </div>

        {/* Product Count */}
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-semibold text-gray-800">
            {loading
              ? "Loading products..."
              : `${totalProducts.toLocaleString("en-IN")} products found`}
          </p>

          <p className="text-xs text-gray-500 sm:text-sm">
            Showing {products.length} products on this page
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex min-h-[250px] flex-col items-center justify-center">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-orange-100 border-t-orange-500" />

            <p className="mt-4 text-sm font-semibold text-orange-500">
              Loading Products...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-xl border border-red-100 bg-red-50 p-5 text-center text-sm text-red-600 sm:p-6">
            <p>{error}</p>

            <button
              onClick={() => setPage((p) => p)}
              className="mt-3 font-semibold underline"
            >
              Please check your connection and try again.
            </button>
          </div>
        )}

        {/* Products */}
        {!loading && !error && products.length > 0 && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
              />
            ))}
          </div>
        )}

        {/* No Products */}
        {!loading && !error && products.length === 0 && (
          <div className="rounded-2xl bg-white px-4 py-14 text-center shadow-sm sm:py-20">
            <div className="mb-4 text-5xl">🔎</div>

            <h2 className="text-xl font-bold text-gray-800 sm:text-2xl">
              No Products Found
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Try changing your filters or search.
            </p>

            <button
              onClick={clearFilters}
              className="mt-5 rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Pagination */}
        {!loading && !error && totalPages > 1 && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:mt-12">

            <button
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              className="rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-xs font-semibold text-gray-700 transition hover:border-orange-500 hover:text-orange-500 disabled:cursor-not-allowed disabled:opacity-40 sm:px-5 sm:text-sm"
            >
              ← Previous
            </button>

            <span className="rounded-lg bg-orange-50 px-4 py-2.5 text-xs font-bold text-orange-600 sm:text-sm">
              Page {page} of {totalPages}
            </span>

            <button
              disabled={page === totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-xs font-semibold text-gray-700 transition hover:border-orange-500 hover:text-orange-500 disabled:cursor-not-allowed disabled:opacity-40 sm:px-5 sm:text-sm"
            >
              Next →
            </button>

          </div>
        )}

      </div>
    </div>
  );
}

export default Products;
