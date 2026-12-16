import mongoose from "mongoose";

const notificationSchema =
  new mongoose.Schema(
    {
      // ================================================
      // RECIPIENT
      // ================================================

      recipientId: {
        type:
          mongoose.Schema.Types.ObjectId,

        ref: "User",

        required: true,

        index: true,
      },

      // ================================================
      // TYPE
      // ================================================

      type: {
        type: String,

        enum: [
          "booking_created",
          "booking_confirmed",
          "booking_cancelled",

          "payment_success",
          "payment_failed",
          "refund_processed",

          "guide_unlocked",

          "review_submitted",
          "review_approved",
          "review_rejected",

          "host_booking",
          "system",
        ],

        required: true,

        index: true,
      },

      // ================================================
      // TITLE
      // ================================================

      title: {
        type: String,

        required: true,

        trim: true,

        maxlength: 150,
      },

      // ================================================
      // MESSAGE
      // ================================================

      message: {
        type: String,

        required: true,

        trim: true,

        maxlength: 500,
      },

      // ================================================
      // OPTIONAL RELATED RESOURCE
      // ================================================

      resourceType: {
        type: String,

        enum: [
          "booking",
          "payment",
          "homestay",
          "guide",
          "review",
          "system",
          null,
        ],

        default: null,
      },

      resourceId: {
        type:
          mongoose.Schema.Types.ObjectId,

        default: null,
      },

      // ================================================
      // FRONTEND ACTION URL
      // ================================================

      actionUrl: {
        type: String,

        trim: true,

        maxlength: 500,

        default: null,
      },

      // ================================================
      // READ STATUS
      // ================================================

      isRead: {
        type: Boolean,

        default: false,

        index: true,
      },

      readAt: {
        type: Date,

        default: null,
      },
    },

    {
      timestamps: true,
    }
  );

// ================================================
// INDEXES
// ================================================

notificationSchema.index({
  recipientId: 1,
  isRead: 1,
  createdAt: -1,
});

notificationSchema.index({
  recipientId: 1,
  createdAt: -1,
});

const Notification =
  mongoose.model(
    "Notification",
    notificationSchema
  );

export default Notification;