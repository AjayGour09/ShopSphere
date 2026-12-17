
import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";

import products from "../data/products";
import ProductCard from "../components/ProductCard";

const categories = [
  "All",
  "Men",
  "Women",
  "Shoes",
  "Watches",
  "Bags",
  "Kids",
];

function Products() {
  const { category } = useParams();

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

  const selectedCategory = category?.toLowerCase() || "all";

  let filteredProducts = products.filter((product) => {
    const categoryMatch =
      selectedCategory === "all" ||
      product.category.toLowerCase() === selectedCategory;

    const searchMatch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return categoryMatch && searchMatch;
  });

  if (sort === "low") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => a.price - b.price
    );
  }

  if (sort === "high") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => b.price - a.price
    );
  }

  const heading = category
    ? category.charAt(0).toUpperCase() + category.slice(1)
    : "All Products";

  const validCategory = categories.some(
    (item) => item.toLowerCase() === selectedCategory
  );

  if (!validCategory) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-2xl font-bold">Category Not Found</h2>
        <Link to="/products" className="mt-4 inline-block text-orange-500">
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
            Explore our latest collection.
          </p>
        </div>

        {/* Search and Sort */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:justify-between">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-orange-500 md:w-80"
          />

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none"
          >
            <option value="default">Sort By</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>

        {/* Category Filter */}
        <div className="mb-8 flex flex-wrap gap-3">
          {categories.map((item) => (
            <Link
              key={item}
              to={
                item === "All"
                  ? "/products"
                  : `/products/${item}`
              }
              className={`rounded-full px-5 py-2 font-medium ${
                selectedCategory === item.toLowerCase()
                  ? "bg-orange-500 text-white"
                  : "bg-white text-gray-700 hover:bg-orange-100"
              }`}
            >
              {item}
            </Link>
          ))}
        </div>

        {/* Products */}
        <p className="mb-5 text-sm text-gray-500">
          {filteredProducts.length} products found
        </p>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <h2 className="text-2xl font-bold text-gray-800">
              No Products Found
            </h2>

            <p className="mt-2 text-gray-500">
              Try another search.
            </p>
          </div>
        )}

      </div>
    </div>
  );
}

export default Products;
