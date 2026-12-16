import express from "express";

import {
  createPaymentOrder,
  verifyPayment,
} from "../controllers/paymentController.js";

import {
  protect,
  authorize,
} from "../middleware/authMiddleware.js";

const router =
  express.Router();

router.post(
  "/create-order",
  protect,
  authorize("traveler"),
  createPaymentOrder
);

router.post(
  "/verify",
  protect,
  authorize("traveler"),
  verifyPayment
);

export default router;