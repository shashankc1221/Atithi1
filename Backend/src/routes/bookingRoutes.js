import express from "express";

import {
  checkAvailability,
  createBooking,
  getMyBookings,
  getHostBookings,
  getBookingById,
  cancelBooking,
} from "../controllers/bookingController.js";

import {
  protect,
  authorize,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Availability can be checked without login
router.get(
  "/availability",
  checkAvailability
);

// Traveler booking
router.post(
  "/",
  protect,
  authorize("traveler"),
  createBooking
);

// Traveler bookings
router.get(
  "/my",
  protect,
  authorize("traveler"),
  getMyBookings
);

// Host bookings
router.get(
  "/host",
  protect,
  authorize("host"),
  getHostBookings
);

// Single booking
router.get(
  "/:id",
  protect,
  getBookingById
);

// Traveler cancellation
router.put(
  "/:id/cancel",
  protect,
  authorize("traveler"),
  cancelBooking
);

export default router;