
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
      <div className="flex min-h-[70vh] items-center justify-center px-4">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-orange-100 border-t-orange-500" />
          <p className="font-semibold text-orange-500">
            Loading Product...
          </p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <div className="mb-4 text-5xl">🛍️</div>

        <h2 className="text-xl font-bold text-gray-800 sm:text-2xl">
          {error || "Product Not Found"}
        </h2>

        <Link
          to="/products"
          className="mt-5 rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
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
    <div className="min-h-screen bg-gray-50 px-3 py-6 sm:px-5 sm:py-8 lg:px-8 lg:py-10">
      <div className="mx-auto max-w-7xl">

        {/* Breadcrumb */}
        <div className="mb-5 flex flex-wrap items-center gap-2 text-xs text-gray-500 sm:mb-6 sm:text-sm">
          <Link to="/" className="transition hover:text-orange-500">
            Home
          </Link>

          <span>/</span>

          <Link
            to="/products"
            className="transition hover:text-orange-500"
          >
            Products
          </Link>

          <span>/</span>

          <span className="max-w-[180px] truncate font-medium text-gray-800 sm:max-w-xs">
            {product.name}
          </span>
        </div>

        <div className="grid gap-6 rounded-2xl bg-white p-4 shadow-sm sm:p-6 md:gap-8 lg:grid-cols-2 lg:gap-12 lg:p-8">

          {/* Product Gallery */}
          <div className="min-w-0">

            {/* Main Image */}
            <div className="relative flex h-[300px] items-center justify-center overflow-hidden rounded-xl bg-gray-50 sm:h-[400px] md:h-[480px] lg:h-[520px]">
              {selectedImage ? (
                <img
                  src={selectedImage}
                  alt={product.name}
                  className="h-full w-full object-contain p-3 transition duration-300 hover:scale-105 sm:p-5"
                />
              ) : (
                <p className="text-sm text-gray-400">
                  No image available
                </p>
              )}

              {discount > 0 && (
                <span className="absolute left-3 top-3 rounded-lg bg-green-600 px-3 py-1.5 text-xs font-bold text-white sm:left-4 sm:top-4 sm:text-sm">
                  {discount}% OFF
                </span>
              )}
            </div>

            {/* Thumbnail Images */}
            {images.length > 1 && (
              <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
                {images.map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    onClick={() => setSelectedImage(image)}
                    aria-label={`View product image ${index + 1}`}
                    className={`h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition sm:h-20 sm:w-20 ${
                      selectedImage === image
                        ? "border-orange-500 ring-2 ring-orange-100"
                        : "border-gray-200 hover:border-orange-300"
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

            {/* Gallery Information */}
            <p className="mt-3 text-center text-xs text-gray-400">
              Select an image to view the product
            </p>
          </div>

          {/* Product Information */}
          <div className="flex min-w-0 flex-col">

            {/* Category */}
            <p className="w-fit rounded-md bg-orange-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-orange-500 sm:text-sm">
              {product.category}
            </p>

            {/* Product Name */}
            <h1 className="mt-3 break-words text-2xl font-extrabold leading-tight text-gray-900 sm:text-3xl lg:text-4xl">
              {product.name}
            </h1>

            {/* Brand */}
            {product.brand && (
              <p className="mt-2 text-sm text-gray-500">
                Brand:{" "}
                <span className="font-semibold text-gray-800">
                  {product.brand}
                </span>
              </p>
            )}

            {/* Rating */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-green-600 px-3 py-1 text-xs font-semibold text-white sm:text-sm">
                ★ {Number(product.rating || 0).toFixed(1)}
              </span>

              <span className="text-xs text-gray-500 sm:text-sm">
                ({product.numReviews || 0} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="mt-5 border-b border-gray-100 pb-5 sm:mt-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
                  ₹{selectedPrice.toLocaleString("en-IN")}
                </span>

                {selectedOldPrice > selectedPrice && (
                  <>
                    <span className="text-base text-gray-400 line-through sm:text-xl">
                      ₹{selectedOldPrice.toLocaleString("en-IN")}
                    </span>

                    <span className="rounded-md bg-green-50 px-2 py-1 text-xs font-bold text-green-600 sm:text-sm">
                      {discount}% OFF
                    </span>
                  </>
                )}
              </div>

              <p className="mt-2 text-xs text-gray-400">
                Inclusive of all applicable taxes
              </p>
            </div>

            {/* Description */}
            <div className="mt-5">
              <h3 className="mb-2 text-sm font-bold text-gray-900 sm:text-base">
                Product Description
              </h3>

              <p className="text-sm leading-7 text-gray-600">
                {product.description}
              </p>
            </div>

            {/* Stock */}
            <div className="mt-5">
              <span
                className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold sm:text-sm ${
                  product.stock > 0
                    ? "bg-green-50 text-green-600"
                    : "bg-red-50 text-red-500"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    product.stock > 0
                      ? "bg-green-500"
                      : "bg-red-500"
                  }`}
                />

                {product.stock > 0
                  ? `${product.stock} items available`
                  : "Out of Stock"}
              </span>
            </div>

            {/* Size Selection */}
            {hasSizes && (
              <div className="mt-6">
                <h3 className="mb-3 text-sm font-bold text-gray-900 sm:text-base">
                  Select Size
                </h3>

                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-11 rounded-lg border px-4 py-2.5 text-sm font-semibold transition ${
                        selectedSize === size
                          ? "border-orange-500 bg-orange-500 text-white shadow-sm"
                          : "border-gray-300 text-gray-700 hover:border-orange-500 hover:text-orange-500"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>

                <p className="mt-2 text-xs text-gray-400">
                  Price may vary according to selected size.
                </p>
              </div>
            )}

            {/* Color Selection */}
            {hasColors && (
              <div className="mt-6">
                <h3 className="mb-3 text-sm font-bold text-gray-900 sm:text-base">
                  Select Color
                </h3>

                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`rounded-lg border px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                        selectedColor === color
                          ? "border-orange-500 bg-orange-50 text-orange-600 ring-1 ring-orange-200"
                          : "border-gray-300 text-gray-700 hover:border-orange-500"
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
              <h3 className="mb-3 text-sm font-bold text-gray-900 sm:text-base">
                Quantity
              </h3>

              <div className="flex w-fit items-center overflow-hidden rounded-lg border border-gray-300">
                <button
                  disabled={quantity <= 1}
                  onClick={() =>
                    setQuantity((q) => Math.max(1, q - 1))
                  }
                  className="px-4 py-2.5 text-xl text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  −
                </button>

                <span className="min-w-12 text-center text-sm font-semibold text-gray-800">
                  {quantity}
                </span>

                <button
                  disabled={quantity >= product.stock}
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-4 py-2.5 text-xl text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  +
                </button>
              </div>
            </div>

            {/* Purchase Buttons */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                onClick={() => handlePurchase("/cart")}
                disabled={product.stock <= 0}
                className="rounded-lg border-2 border-gray-900 px-5 py-3 text-sm font-bold text-gray-900 transition hover:bg-gray-900 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                Add to Cart
              </button>

              <button
                onClick={() => handlePurchase("/checkout")}
                disabled={product.stock <= 0}
                className="rounded-lg bg-orange-500 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Buy Now
              </button>
            </div>

            {/* Benefits */}
            <div className="mt-6 space-y-3 rounded-xl bg-gray-50 p-4 text-xs text-gray-600 sm:text-sm">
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
