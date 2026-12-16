import express from "express";

import {
  createHomestay,
  getMyHomestays,
  getHomestayById,
  getVerifiedHomestays,
  updateHomestay,
  deleteHomestay,
} from "../controllers/homestayController.js";

import {
  protect,
  authorize,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// ======================================================
// PUBLIC ROUTES
// ======================================================

// Get all verified homestays
router.get("/", getVerifiedHomestays);

// ======================================================
// HOST ROUTES
// ======================================================

// Create homestay
router.post(
  "/",
  protect,
  authorize("host"),
  createHomestay
);

// Get logged-in host's homestays
router.get(
  "/my",
  protect,
  authorize("host"),
  getMyHomestays
);

// Update homestay
router.put(
  "/:id",
  protect,
  authorize("host"),
  updateHomestay
);

// Delete homestay
router.delete(
  "/:id",
  protect,
  authorize("host"),
  deleteHomestay
);

// ======================================================
// PUBLIC ROUTE (KEEP THIS LAST)
// ======================================================

// Get single homestay by ID
router.get("/:id", getHomestayById);

export default router;