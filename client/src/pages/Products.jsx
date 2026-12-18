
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
    ? decodedCategory.replace(/-/g, " ")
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

  if (!validCategory) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-2xl font-bold">
          Category Not Found
        </h2>

        <Link
          to="/products"
          className="mt-4 inline-block text-orange-500"
        >
          View All Products
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-5 py-12">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-8">
          <h1 className="text-4xl font-extrabold text-gray-900">
            {heading}
          </h1>

          <p className="mt-2 text-gray-500">
            Discover products from our latest collection.
          </p>
        </div>

        {/* Search */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search products by name or brand..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-gray-300 bg-white px-5 py-3 outline-none focus:border-orange-500 md:w-96"
          />
        </div>

        {/* Category Filter */}
        <div className="mb-8 flex flex-wrap gap-3">
          {categories.map((item) => (
            <Link
              key={item}
              to={
                item === "All"
                  ? "/products"
                  : `/products/${encodeURIComponent(item)}`
              }
              className={`rounded-full px-5 py-2 font-medium transition ${
                selectedCategory === item.toLowerCase()
                  ? "bg-orange-500 text-white"
                  : "bg-white text-gray-700 hover:bg-orange-100"
              }`}
            >
              {item}
            </Link>
          ))}
        </div>

        {/* Advanced Filters */}
        <div className="mb-8 grid grid-cols-1 gap-5 rounded-xl bg-white p-5 shadow-sm sm:grid-cols-2 lg:grid-cols-3">

          {/* Brand */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Brand
            </label>

            <input
              type="text"
              placeholder="Enter brand name"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-orange-500"
            />
          </div>

          {/* Minimum Price */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Minimum Price (₹)
            </label>

            <input
              type="number"
              min="0"
              placeholder="Min price"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-orange-500"
            />
          </div>

          {/* Maximum Price */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Maximum Price (₹)
            </label>

            <input
              type="number"
              min="0"
              placeholder="Max price"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-orange-500"
            />
          </div>

          {/* Rating Filter */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Customer Rating
            </label>

            <select
              value={minRating}
              onChange={(e) => setMinRating(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 outline-none focus:border-orange-500"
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
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Availability
            </label>

            <select
              value={inStock}
              onChange={(e) => setInStock(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 outline-none focus:border-orange-500"
            >
              <option value="">All Products</option>
              <option value="true">In Stock</option>
              <option value="false">Out of Stock</option>
            </select>
          </div>

          {/* Sorting */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Sort Products
            </label>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 outline-none"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Clear Filters */}
          <div className="sm:col-span-2 lg:col-span-3">
            <button
              onClick={clearFilters}
              className="rounded-lg bg-gray-900 px-5 py-2 font-semibold text-white transition hover:bg-orange-500"
            >
              Clear All Filters
            </button>
          </div>
        </div>

        {/* Product Count */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-gray-500">
            {loading
              ? "Loading products..."
              : `${totalProducts.toLocaleString("en-IN")} products found`}
          </p>

          <p className="text-sm text-gray-500">
            Showing {products.length} products on this page
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="py-20 text-center">
            <p className="text-lg font-semibold text-orange-500">
              Loading Products...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-xl bg-red-50 p-6 text-center text-red-600">
            {error}
          </div>
        )}

        {/* Products */}
        {!loading && !error && products.length > 0 && (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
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
          <div className="py-20 text-center">
            <h2 className="text-2xl font-bold text-gray-800">
              No Products Found
            </h2>

            <p className="mt-2 text-gray-500">
              Try changing your filters or search.
            </p>
          </div>
        )}

        {/* Pagination */}
        {!loading && !error && totalPages > 1 && (
          <div className="mt-12 flex flex-wrap items-center justify-center gap-3">

            <button
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              className="rounded-lg border bg-white px-5 py-2 font-medium disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            <span className="px-3 font-semibold">
              Page {page} of {totalPages}
            </span>

            <button
              disabled={page === totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="rounded-lg border bg-white px-5 py-2 font-medium disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>

          </div>
        )}

      </div>
    </div>
  );
}

export default Products;
