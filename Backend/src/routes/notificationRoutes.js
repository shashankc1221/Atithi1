import express from "express";

import {
  getNotifications,
  markNotificationRead,
  markAllNotificationsRead,
  deleteNotification,
} from "../controllers/notificationController.js";

import {
  protect,
} from "../middleware/authMiddleware.js";

const router =
  express.Router();

// All notification endpoints require login.

router.use(
  protect
);

// Get notifications
router.get(
  "/",
  getNotifications
);

// Mark one read
router.put(
  "/:notificationId/read",
  markNotificationRead
);

// Mark all read
router.put(
  "/read-all",
  markAllNotificationsRead
);

// Delete
router.delete(
  "/:notificationId",
  deleteNotification
);

export default router;