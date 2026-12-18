
import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
      maxlength: 200,
    },

    slug: {
      type: String,
      trim: true,
      lowercase: true,
      index: true,
    },

    sku: {
      type: String,
      trim: true,
      uppercase: true,
      sparse: true,
      unique: true,
    },

    description: {
      type: String,
      required: [true, "Product description is required"],
      trim: true,
    },

    price: {
      type: Number,
      required: [true, "Product price is required"],
      min: 0,
    },

    oldPrice: {
      type: Number,
      min: 0,
      default: null,
    },

    category: {
      type: String,
      required: [true, "Product category is required"],
      trim: true,
      index: true,
    },

    subcategory: {
      type: String,
      trim: true,
      default: "",
    },

    brand: {
      type: String,
      default: "ShopSphere",
      trim: true,
      index: true,
    },

    image: {
      type: String,
      required: [true, "Product image is required"],
    },

    images: {
      type: [String],
      default: [],
    },

    stock: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },

    sizes: {
      type: [String],
      default: [],
    },

    colors: {
      type: [String],
      default: [],
    },

    attributes: {
      type: Map,
      of: String,
      default: {},
    },

    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },

    numReviews: {
      type: Number,
      default: 0,
      min: 0,
    },

    isFeatured: {
      type: Boolean,
      default: false,
    },

    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Search index
productSchema.index({
  name: "text",
  description: "text",
  brand: "text",
});

// Category and price filtering
productSchema.index({
  category: 1,
  price: 1,
});

// Category and newest products
productSchema.index({
  category: 1,
  createdAt: -1,
});

// Brand filtering
productSchema.index({
  brand: 1,
  price: 1,
});

// Active products and sorting
productSchema.index({
  isActive: 1,
  createdAt: -1,
});

const Product = mongoose.model("Product", productSchema);

export default Product;
