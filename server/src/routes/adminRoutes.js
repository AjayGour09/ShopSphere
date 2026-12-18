
import express from "express";

import { protect } from "../middlewares/authMiddleware.js";
import { adminOnly } from "../middlewares/adminMiddleware.js";

import {
  getDashboardStats,
  getAllOrders,
  updateOrderStatus,
  addProduct,
  getAllProducts,
  updateProduct,
  deleteProduct,
} from "../controllers/adminController.js";

import {
  importProducts,
} from "../controllers/productImportController.js";

const router = express.Router();

// Admin Authentication
router.use(protect, adminOnly);

// Dashboard
router.get("/dashboard", getDashboardStats);

// Orders
router.get("/orders", getAllOrders);
router.patch("/orders/:id/status", updateOrderStatus);

// Bulk Product Import
router.post("/products/import", importProducts);

// Product Management
router.post("/products", addProduct);
router.get("/products", getAllProducts);
router.put("/products/:id", updateProduct);
router.delete("/products/:id", deleteProduct);

export default router;
