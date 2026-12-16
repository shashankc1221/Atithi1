import express from "express";

import {
  createReview,
  getHomestayReviews,
  getPendingReviews,
  approveReview,
  rejectReview,
} from "../controllers/reviewController.js";

import {
  protect,
  authorize,
} from "../middleware/authMiddleware.js";

const router =
  express.Router();

// =====================================================
// PUBLIC / TRAVELER
// =====================================================

router.get(
  "/homestay/:homestayId",
  getHomestayReviews
);

// =====================================================
// TRAVELER
// =====================================================

router.post(
  "/",
  protect,
  authorize("traveler"),
  createReview
);

// =====================================================
// ADMIN
// =====================================================

router.get(
  "/admin/pending",
  protect,
  authorize("admin"),
  getPendingReviews
);

router.put(
  "/admin/:reviewId/approve",
  protect,
  authorize("admin"),
  approveReview
);

router.put(
  "/admin/:reviewId/reject",
  protect,
  authorize("admin"),
  rejectReview
);

export default router;