import express from "express";

import {
  savePreferences,
  getMyPreferences,
  generatePersonalizedGuide,
} from "../controllers/recommendationController.js";

import {
  protect,
  authorize,
} from "../middleware/authMiddleware.js";

const router =
  express.Router();

router.use(
  protect,
  authorize("traveler")
);

// =====================================================
// PREFERENCES
// =====================================================

router.get(
  "/preferences",
  getMyPreferences
);

router.put(
  "/preferences",
  savePreferences
);

// =====================================================
// PERSONALIZED GUIDE
// =====================================================

router.post(
  "/generate",
  generatePersonalizedGuide
);

export default router;