import express from "express";

import {
  getPendingHomestays,
  verifyHomestay,
  rejectHomestay,
  getAllHomestays,
} from "../controllers/adminController.js";

import {
  protect,
  authorize,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Protect all admin routes
router.use(protect);
router.use(authorize("admin"));

// Get all homestays
router.get(
  "/homestays",
  getAllHomestays
);

// Get pending homestays
router.get(
  "/homestays/pending",
  getPendingHomestays
);

// Verify homestay
router.put(
  "/homestays/:id/verify",
  verifyHomestay
);

// Reject homestay
router.put(
  "/homestays/:id/reject",
  rejectHomestay
);

export default router;