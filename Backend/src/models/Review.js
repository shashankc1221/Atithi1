import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    // ================================================
    // TRAVELER
    // ================================================

    travelerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    // ================================================
    // HOMESTAY
    // ================================================

    homestayId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Homestay",
      required: true,
      index: true,
    },

    // ================================================
    // BOOKING
    // ================================================

    // bookingId: {
    //   type: mongoose.Schema.Types.ObjectId,
    //   ref: "Booking",
    //   required: true,
    //   unique: true,
    // },

    bookingId: {
  type: String,
  required: true,
  unique: true,
},

    // ================================================
    // RATING
    // ================================================

    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },

    // ================================================
    // REVIEW
    // ================================================

    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    comment: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
      maxlength: 2000,
    },

    // ================================================
    // OPTIONAL CATEGORY RATINGS
    // ================================================

    cleanliness: {
      type: Number,
      min: 1,
      max: 5,
      default: null,
    },

    location: {
      type: Number,
      min: 1,
      max: 5,
      default: null,
    },

    hospitality: {
      type: Number,
      min: 1,
      max: 5,
      default: null,
    },

    valueForMoney: {
      type: Number,
      min: 1,
      max: 5,
      default: null,
    },

    // ================================================
    // MODERATION
    // ================================================

    status: {
      type: String,
      enum: [
        "pending",
        "approved",
        "rejected",
      ],
      default: "pending",
      index: true,
    },

    moderationReason: {
      type: String,
      trim: true,
      maxlength: 500,
      default: null,
    },

    moderatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    moderatedAt: {
      type: Date,
      default: null,
    },

    // ================================================
    // HELPFUL VOTES
    // ================================================

    helpfulCount: {
      type: Number,
      default: 0,
      min: 0,
    },

    // ================================================
    // RESPONSE FROM HOST
    // ================================================

    hostResponse: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: null,
    },

    hostRespondedAt: {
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

reviewSchema.index({
  homestayId: 1,
  status: 1,
});

reviewSchema.index({
  travelerId: 1,
  createdAt: -1,
});

const Review =
  mongoose.model(
    "Review",
    reviewSchema
  );

export default Review;