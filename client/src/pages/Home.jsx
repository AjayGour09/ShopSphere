
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import men from "../assets/men1.webp";
import women from "../assets/women.webp";
import shoes from "../assets/shoes.webp";
import watch from "../assets/watch1.webp";
import bag from "../assets/bag1.webp";
import kids from "../assets/kids.webp";

import api from "../services/api";
import ProductCard from "../components/ProductCard";

const categories = [
  { id: 1, name: "Men", image: men },
  { id: 2, name: "Women", image: women },
  { id: 3, name: "Shoes", image: shoes },
  { id: 4, name: "Watches", image: watch },
  { id: 5, name: "Bags", image: bag },
  { id: 6, name: "Kids", image: kids },
];

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const response = await api.get("/products", {
          params: {
            page: 1,
            limit: 4,
            sort: "newest",
          },
        });

        setProducts(response.data.data || []);
      } catch (error) {
        console.error("Featured products error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedProducts();
  }, []);

  return (
    <div className="bg-gray-50">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-900 to-gray-700 px-5 py-24 text-center text-white">
        <h1 className="text-4xl font-extrabold md:text-6xl">
          Welcome to ShopSphere
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-gray-300">
          Discover the latest fashion, shoes, watches and accessories
          at amazing prices.
        </p>

        <Link
          to="/products"
          className="mt-8 inline-block rounded-lg bg-orange-500 px-8 py-3 font-semibold hover:bg-orange-600"
        >
          Shop Now
        </Link>
      </section>

      {/* Categories */}
      <section id="categories" className="mx-auto max-w-7xl px-5 py-16">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            Shop By Category
          </h2>

          <p className="mt-2 text-gray-500">
            Choose your favourite category
          </p>
        </div>

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/products/${category.name}`}
              className="group overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="h-40 overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                />
              </div>

              <h3 className="py-4 text-center font-bold text-gray-800 group-hover:text-orange-500">
                {category.name}
              </h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="mx-auto max-w-7xl px-5 pb-16">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-3xl font-bold text-gray-900">
            Featured Products
          </h2>

          <Link
            to="/products"
            className="font-semibold text-orange-500 hover:text-orange-600"
          >
            View All
          </Link>
        </div>

        {loading ? (
          <p className="py-10 text-center text-gray-500">
            Loading products...
          </p>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
              />
            ))}
          </div>
        ) : (
          <p className="py-10 text-center text-gray-500">
            No products available.
          </p>
        )}
      </section>

    </div>
  );
}

export default Home;
