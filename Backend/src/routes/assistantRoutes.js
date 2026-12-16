import express from "express";

import {
  chatWithAssistant,
  getConversation,
} from "../controllers/assistantController.js";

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

// Chat with AI
router.post(
  "/chat",
  chatWithAssistant
);

// Get previous conversation
router.get(
  "/conversation/:conversationId",
  getConversation
);

export default router;