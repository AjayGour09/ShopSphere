
import express from "express";

import { protect } from "../middlewares/authMiddleware.js";
import { adminOnly } from "../middlewares/adminMiddleware.js";

import {
  getDashboardStats,
  getAllOrders,
  updateOrderStatus,
} from "../controllers/adminController.js";

const router = express.Router();

// Every admin route requires login and admin role
router.use(protect, adminOnly);

router.get("/dashboard", getDashboardStats);

router.get("/orders", getAllOrders);

router.patch("/orders/:id/status", updateOrderStatus);

export default router;
