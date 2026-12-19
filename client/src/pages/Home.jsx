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
    <div className="min-h-screen overflow-x-hidden bg-gray-50">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-900 to-gray-700 px-4 py-16 text-center text-white sm:px-6 sm:py-20 md:py-24">

        <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
          Welcome to ShopSphere
        </h1>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-gray-300 sm:mt-5 sm:text-base md:text-lg">
          Discover the latest fashion, shoes, watches and accessories
          at amazing prices.
        </p>

        <Link
          to="/products"
          className="mt-7 inline-block rounded-lg bg-orange-500 px-7 py-3 text-sm font-semibold transition hover:bg-orange-600 sm:mt-8 sm:px-8 sm:text-base"
        >
          Shop Now
        </Link>

      </section>

      {/* Categories */}
      <section
        id="categories"
        className="mx-auto max-w-7xl scroll-mt-20 px-4 py-12 sm:px-6 sm:py-14 md:py-16 lg:px-8"
      >

        <div className="mb-8 text-center sm:mb-10">

          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Shop By Category
          </h2>

          <p className="mt-2 text-sm text-gray-500 sm:text-base">
            Choose your favourite category
          </p>

        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6">

          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/products/${category.name}`}
              className="group overflow-hidden rounded-xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >

              <div className="h-32 overflow-hidden sm:h-40 md:h-44 lg:h-40">

                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                />

              </div>

              <h3 className="py-3 text-center text-sm font-bold text-gray-800 transition group-hover:text-orange-500 sm:py-4 sm:text-base">
                {category.name}
              </h3>

            </Link>
          ))}

        </div>

      </section>

      {/* Featured Products */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8">

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 sm:mb-8">

          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Featured Products
          </h2>

          <Link
            to="/products"
            className="shrink-0 text-sm font-semibold text-orange-500 transition hover:text-orange-600 sm:text-base"
          >
            View All →
          </Link>

        </div>

        {loading ? (

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">

            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="animate-pulse overflow-hidden rounded-xl bg-white"
              >
                <div className="h-40 bg-gray-200 sm:h-56 md:h-64" />

                <div className="space-y-3 p-3 sm:p-5">
                  <div className="h-3 w-1/3 rounded bg-gray-200" />
                  <div className="h-4 w-4/5 rounded bg-gray-200" />
                  <div className="h-4 w-1/2 rounded bg-gray-200" />
                </div>
              </div>
            ))}

          </div>

        ) : products.length > 0 ? (

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">

            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
              />
            ))}

          </div>

        ) : (

          <p className="py-10 text-center text-sm text-gray-500 sm:text-base">
            No products available.
          </p>

        )}

      </section>

    </div>
  );
}

export default Home;