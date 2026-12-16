import express from "express";

import {
  getPublishedGuides,
  getGuideById,
  getGuideByDestination,
  getMyGuides,
  createGuide,
  updateGuide,
  deleteGuide,
} from "../controllers/guideController.js";

import {
  protect,
  authorize,
} from "../middleware/authMiddleware.js";

const router =
  express.Router();

// ==========================================
// PUBLIC GUIDE DISCOVERY
// ==========================================

router.get(
  "/",
  getPublishedGuides
);

// ==========================================
// TRAVELER'S UNLOCKED GUIDES
// ==========================================

router.get(
  "/my",
  protect,
  authorize("traveler"),
  getMyGuides
);

// ==========================================
// GUIDE BY DESTINATION
// ==========================================

router.get(
  "/destination",
  protect,
  authorize("traveler"),
  getGuideByDestination
);

// ==========================================
// GUIDE BY ID
// ==========================================

router.get(
  "/:id",
  protect,
  authorize("traveler"),
  getGuideById
);

// ==========================================
// ADMIN CREATE
// ==========================================

router.post(
  "/",
  protect,
  authorize("admin"),
  createGuide
);

// ==========================================
// ADMIN UPDATE
// ==========================================

router.put(
  "/:id",
  protect,
  authorize("admin"),
  updateGuide
);

// ==========================================
// ADMIN DELETE
// ==========================================

router.delete(
  "/:id",
  protect,
  authorize("admin"),
  deleteGuide
);

export default router;