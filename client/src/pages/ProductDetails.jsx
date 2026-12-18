
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import api from "../services/api";
import { useCart } from "../context/CartContext";

const sizeExtraPrices = {
  S: 0,
  M: 50,
  L: 100,
  XL: 150,
  XXL: 200,
};

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedImage, setSelectedImage] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/products/${id}`);
        const data = response.data.data;

        setProduct(data);
        setSelectedSize(data.sizes?.[0] || "");
        setSelectedColor(data.colors?.[0] || "");
        setSelectedImage(data.image || data.images?.[0] || "");
        setQuantity(1);
      } catch (error) {
        console.error("Product Details Error:", error);

        setError(
          error.response?.data?.message || "Product not found."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg font-semibold text-orange-500">
          Loading Product...
        </p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-2xl font-bold">
          {error || "Product Not Found"}
        </h2>

        <Link
          to="/products"
          className="mt-4 inline-block text-orange-500"
        >
          Go to Products
        </Link>
      </div>
    );
  }

  const images = [
    ...new Set(
      [product.image, ...(product.images || [])].filter(Boolean)
    ),
  ];

  const hasSizes = product.sizes?.length > 0;
  const hasColors = product.colors?.length > 0;

  // Dynamic price according to selected size
  const sizeExtra = sizeExtraPrices[selectedSize] || 0;

  const selectedPrice = Number(product.price || 0) + sizeExtra;

  const selectedOldPrice = product.oldPrice
    ? Number(product.oldPrice) + sizeExtra
    : 0;

  const discount =
    selectedOldPrice > selectedPrice
      ? Math.round(
          ((selectedOldPrice - selectedPrice) /
            selectedOldPrice) *
            100
        )
      : 0;

  const handlePurchase = (destination) => {
    if (hasSizes && !selectedSize) {
      alert("Please select a size.");
      return;
    }

    if (hasColors && !selectedColor) {
      alert("Please select a color.");
      return;
    }

    if (quantity < 1 || quantity > product.stock) {
      alert("Please select a valid quantity.");
      return;
    }

    addToCart({
      ...product,
      id: product._id,
      price: selectedPrice,
      oldPrice: selectedOldPrice,
      size: selectedSize,
      color: selectedColor,
      quantity,
    });

    navigate(destination);
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 md:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Breadcrumb */}
        <div className="mb-6 text-sm text-gray-500">
          <Link to="/" className="hover:text-orange-500">
            Home
          </Link>

          {" / "}

          <Link to="/products" className="hover:text-orange-500">
            Products
          </Link>

          {" / "}

          <span className="text-gray-800">
            {product.name}
          </span>
        </div>

        <div className="grid gap-10 rounded-2xl bg-white p-5 shadow-sm md:grid-cols-2 md:p-8">

          {/* Product Gallery */}
          <div>
            <div className="flex h-[350px] items-center justify-center overflow-hidden rounded-xl bg-gray-100 md:h-[520px]">
              {selectedImage ? (
                <img
                  src={selectedImage}
                  alt={product.name}
                  className="h-full w-full object-contain"
                />
              ) : (
                <p className="text-gray-400">
                  No image available
                </p>
              )}
            </div>

            {images.length > 1 && (
              <div className="mt-4 flex flex-wrap gap-3">
                {images.map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    onClick={() => setSelectedImage(image)}
                    className={`h-20 w-20 overflow-hidden rounded-lg border-2 ${
                      selectedImage === image
                        ? "border-orange-500"
                        : "border-gray-200"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Information */}
          <div className="flex flex-col">

            <p className="font-semibold text-orange-500">
              {product.category}
            </p>

            <h1 className="mt-3 text-3xl font-extrabold text-gray-900 md:text-4xl">
              {product.name}
            </h1>

            {product.brand && (
              <p className="mt-2 text-gray-500">
                Brand:{" "}
                <span className="font-semibold text-gray-800">
                  {product.brand}
                </span>
              </p>
            )}

            {/* Rating */}
            <div className="mt-4 flex items-center gap-2">
              <span className="rounded-md bg-green-600 px-3 py-1 text-sm font-semibold text-white">
                ★ {Number(product.rating || 0).toFixed(1)}
              </span>

              <span className="text-sm text-gray-500">
                ({product.numReviews || 0} reviews)
              </span>
            </div>

            {/* Dynamic Price */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="text-3xl font-bold text-gray-900">
                ₹{selectedPrice.toLocaleString("en-IN")}
              </span>

              {selectedOldPrice > selectedPrice && (
                <>
                  <span className="text-xl text-gray-400 line-through">
                    ₹{selectedOldPrice.toLocaleString("en-IN")}
                  </span>

                  <span className="font-semibold text-green-600">
                    {discount}% OFF
                  </span>
                </>
              )}
            </div>

            <p className="mt-6 leading-7 text-gray-600">
              {product.description}
            </p>

            {/* Stock */}
            <p
              className={`mt-5 font-semibold ${
                product.stock > 0
                  ? "text-green-600"
                  : "text-red-500"
              }`}
            >
              {product.stock > 0
                ? `${product.stock} items available`
                : "Out of Stock"}
            </p>

            {/* Size Selection */}
            {hasSizes && (
              <div className="mt-6">
                <h3 className="mb-3 font-bold">
                  Select Size
                </h3>

                <div className="flex flex-wrap gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`rounded-lg border px-5 py-2 ${
                        selectedSize === size
                          ? "border-orange-500 bg-orange-500 text-white"
                          : "border-gray-300 hover:border-orange-500"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Color Selection */}
            {hasColors && (
              <div className="mt-6">
                <h3 className="mb-3 font-bold">
                  Select Color
                </h3>

                <div className="flex flex-wrap gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`rounded-lg border px-4 py-2 ${
                        selectedColor === color
                          ? "border-orange-500 bg-orange-50 text-orange-600"
                          : "border-gray-300 hover:border-orange-500"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mt-6">
              <h3 className="mb-3 font-bold">
                Quantity
              </h3>

              <div className="flex w-fit items-center rounded-lg border">
                <button
                  disabled={quantity <= 1}
                  onClick={() =>
                    setQuantity((q) => Math.max(1, q - 1))
                  }
                  className="px-4 py-2 text-xl disabled:opacity-40"
                >
                  −
                </button>

                <span className="px-5 font-semibold">
                  {quantity}
                </span>

                <button
                  disabled={quantity >= product.stock}
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-4 py-2 text-xl disabled:opacity-40"
                >
                  +
                </button>
              </div>
            </div>

            {/* Purchase Buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => handlePurchase("/cart")}
                disabled={product.stock <= 0}
                className="flex-1 rounded-lg border border-gray-900 py-3 font-semibold transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Add to Cart
              </button>

              <button
                onClick={() => handlePurchase("/checkout")}
                disabled={product.stock <= 0}
                className="flex-1 rounded-lg bg-orange-500 py-3 font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Buy Now
              </button>
            </div>

            {/* Benefits */}
            <div className="mt-6 space-y-2 border-t pt-5 text-sm text-gray-500">
              <p>✓ Secure shopping experience</p>
              <p>✓ Product quality information</p>
              <p>✓ Easy browsing and ordering</p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
