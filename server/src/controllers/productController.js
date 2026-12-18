
import mongoose from "mongoose";
import Product from "../models/Product.js";

export const getProducts = async (req, res) => {
  try {
    const {
      search = "",
      category = "",
      subcategory = "",
      brand = "",
      minPrice,
      maxPrice,
      minRating,
      inStock,
      sort = "newest",
      page = 1,
      limit = 12,
    } = req.query;

    // Pagination validation
    const currentPage = Math.max(1, parseInt(page, 10) || 1);
    const pageLimit = Math.min(
      50,
      Math.max(1, parseInt(limit, 10) || 12)
    );

    // Base filter
    const filter = {
      isActive: true,
    };

    // Search filter
    if (search.trim()) {
      filter.$text = {
        $search: search.trim(),
      };
    }

    // Category filter
    if (category.trim() && category.toLowerCase() !== "all") {
      filter.category = {
        $regex: `^${category.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`,
        $options: "i",
      };
    }

    // Subcategory filter
    if (subcategory.trim()) {
      filter.subcategory = {
        $regex: `^${subcategory.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`,
        $options: "i",
      };
    }

    // Brand filter
    if (brand.trim() && brand.toLowerCase() !== "all") {
      filter.brand = {
        $regex: `^${brand.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`,
        $options: "i",
      };
    }

    // Price filter
    const priceFilter = {};

    if (minPrice !== undefined && minPrice !== "") {
      const min = Number(minPrice);

      if (!Number.isFinite(min) || min < 0) {
        return res.status(400).json({
          success: false,
          message: "Invalid minimum price.",
        });
      }

      priceFilter.$gte = min;
    }

    if (maxPrice !== undefined && maxPrice !== "") {
      const max = Number(maxPrice);

      if (!Number.isFinite(max) || max < 0) {
        return res.status(400).json({
          success: false,
          message: "Invalid maximum price.",
        });
      }

      priceFilter.$lte = max;
    }

    if (
      priceFilter.$gte !== undefined &&
      priceFilter.$lte !== undefined &&
      priceFilter.$gte > priceFilter.$lte
    ) {
      return res.status(400).json({
        success: false,
        message: "Minimum price cannot exceed maximum price.",
      });
    }

    if (Object.keys(priceFilter).length > 0) {
      filter.price = priceFilter;
    }

    // Minimum rating filter
    if (minRating !== undefined && minRating !== "") {
      const rating = Number(minRating);

      if (!Number.isFinite(rating) || rating < 0 || rating > 5) {
        return res.status(400).json({
          success: false,
          message: "Rating must be between 0 and 5.",
        });
      }

      filter.rating = {
        $gte: rating,
      };
    }

    // Stock filter
    if (inStock !== undefined && inStock !== "") {
      if (inStock === "true") {
        filter.stock = { $gt: 0 };
      } else if (inStock === "false") {
        filter.stock = { $lte: 0 };
      } else {
        return res.status(400).json({
          success: false,
          message: "Invalid stock filter.",
        });
      }
    }

    // Sorting
    const sortOptions = {
      newest: { createdAt: -1 },
      low: { price: 1, _id: 1 },
      high: { price: -1, _id: 1 },
      rating: { rating: -1, _id: 1 },
      popular: { numReviews: -1, _id: 1 },
    };

    const sortOption = sortOptions[sort] || sortOptions.newest;

    // Total count
    const totalProducts = await Product.countDocuments(filter);

    // Fetch products
    const products = await Product.find(filter)
      .sort(sortOption)
      .skip((currentPage - 1) * pageLimit)
      .limit(pageLimit)
      .lean();

    return res.status(200).json({
      success: true,
      data: products,
      pagination: {
        currentPage,
        limit: pageLimit,
        totalProducts,
        totalPages: Math.ceil(totalProducts / pageLimit),
        hasNextPage: currentPage * pageLimit < totalProducts,
        hasPrevPage: currentPage > 1,
      },
    });
  } catch (error) {
    console.error("Get Products Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch products.",
    });
  }
};

export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID.",
      });
    }

    const product = await Product.findOne({
      _id: id,
      isActive: true,
    }).lean();

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    console.error("Get Product Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch product.",
    });
  }
};
