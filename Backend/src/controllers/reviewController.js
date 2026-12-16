import Review from "../models/Review.js";
import Booking from "../models/Booking.js";
import Homestay from "../models/Homestay.js";



// =====================================================
// CREATE REVIEW
// =====================================================

export const createReview =
  async (req, res) => {
    try {
      const travelerId =
        req.user.id;

      const {
        bookingId,
        rating,
        title,
        comment,
        cleanliness,
        location,
        hospitality,
        valueForMoney,
      } = req.body;

      // -----------------------------------------------
      // VALIDATION
      // -----------------------------------------------

      if (!bookingId) {
        return res.status(400).json({
          success: false,
          message:
            "Booking ID is required.",
        });
      }

      if (
        !rating ||
        rating < 1 ||
        rating > 5
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Rating must be between 1 and 5.",
        });
      }

      if (
        !title ||
        !title.trim()
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Review title is required.",
        });
      }

      if (
        !comment ||
        comment.trim().length < 10
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Review must contain at least 10 characters.",
        });
      }

      // -----------------------------------------------
      // FIND BOOKING
      // -----------------------------------------------
const booking =
  await Booking.findOne({
    bookingId: bookingId,
    travelerId,
  });

      if (!booking) {
        return res.status(404).json({
          success: false,
          message:
            "Booking not found.",
        });
      }

      // -----------------------------------------------
      // ELIGIBILITY
      // -----------------------------------------------

      if (
        booking.status !==
          "completed" &&
        booking.status !==
          "confirmed"
      ) {
        return res.status(400).json({
          success: false,
          message:
            "You can review only an eligible completed or confirmed booking.",
        });
      }

      if (
        booking.paymentStatus !==
        "paid"
      ) {
        return res.status(400).json({
          success: false,
          message:
            "A paid booking is required to submit a review.",
        });
      }

      // -----------------------------------------------
      // CHECK EXISTING REVIEW
      // -----------------------------------------------

      const existingReview =
        await Review.findOne({
          bookingId,
        });

      if (existingReview) {
        return res.status(409).json({
          success: false,
          message:
            "You have already reviewed this booking.",
        });
      }

      // -----------------------------------------------
      // CHECK HOMESTAY
      // -----------------------------------------------

      const homestay =
        await Homestay.findById(
          booking.homestayId
        );

      if (!homestay) {
        return res.status(404).json({
          success: false,
          message:
            "Homestay not found.",
        });
      }

      // -----------------------------------------------
      // CREATE REVIEW
      // -----------------------------------------------

      const review =
        await Review.create({
          travelerId,

          homestayId:
            booking.homestayId,

          bookingId,

          rating,

          title:
            title.trim(),

          comment:
            comment.trim(),

          cleanliness:
            cleanliness ?? null,

          location:
            location ?? null,

          hospitality:
            hospitality ?? null,

          valueForMoney:
            valueForMoney ?? null,

          status:
            "pending",
        });

      return res.status(201).json({
        success: true,
        message:
          "Review submitted successfully and is awaiting moderation.",
        review,
      });
    } catch (error) {
      console.error(
        "Create review error:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          "Failed to create review.",
      });
    }
  };

// =====================================================
// GET HOMESTAY REVIEWS
// =====================================================

export const getHomestayReviews =
  async (req, res) => {
    try {
      const {
        homestayId,
      } = req.params;

      const reviews =
        await Review.find({
          homestayId,
          status:
            "approved",
        })
          .populate(
            "travelerId",
            "name"
          )
          .sort({
            createdAt: -1,
          });

      return res.status(200).json({
        success: true,

        count:
          reviews.length,

        reviews,
      });
    } catch (error) {
      console.error(
        "Get reviews error:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          "Failed to fetch reviews.",
      });
    }
  };


  // =====================================================
// ADMIN — GET PENDING REVIEWS
// =====================================================

export const getPendingReviews =
  async (req, res) => {
    try {
      const reviews =
        await Review.find({
          status:
            "pending",
        })
          .populate(
            "travelerId",
            "name email"
          )
          .populate(
            "homestayId",
            "name location"
          )
          .populate(
            "bookingId",
            "bookingId checkIn checkOut"
          )
          .sort({
            createdAt: -1,
          });

      return res.status(200).json({
        success: true,
        count:
          reviews.length,
        reviews,
      });
    } catch (error) {
      console.error(
        "Pending reviews error:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          "Failed to fetch pending reviews.",
      });
    }
  };

// =====================================================
// ADMIN — APPROVE REVIEW
// =====================================================

export const approveReview =
  async (req, res) => {
    try {
      const {
        reviewId,
      } = req.params;

      const review =
        await Review.findById(
          reviewId
        );

      if (!review) {
        return res.status(404).json({
          success: false,
          message:
            "Review not found.",
        });
      }

      if (
        review.status ===
        "approved"
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Review is already approved.",
        });
      }

      review.status =
        "approved";

      review.moderatedBy =
        req.user.id;

      review.moderatedAt =
        new Date();

      review.moderationReason =
        null;

      await review.save();

      await recalculateHomestayRating(
        review.homestayId
      );

      return res.status(200).json({
        success: true,
        message:
          "Review approved successfully.",
        review,
      });
    } catch (error) {
      console.error(
        "Approve review error:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          "Failed to approve review.",
      });
    }
  };

// =====================================================
// ADMIN — REJECT REVIEW
// =====================================================

export const rejectReview =
  async (req, res) => {
    try {
      const {
        reviewId,
      } = req.params;

      const {
        reason,
      } = req.body;

      const review =
        await Review.findById(
          reviewId
        );

      if (!review) {
        return res.status(404).json({
          success: false,
          message:
            "Review not found.",
        });
      }

      review.status =
        "rejected";

      review.moderatedBy =
        req.user.id;

      review.moderatedAt =
        new Date();

      review.moderationReason =
        reason?.trim() ||
        "Review rejected by administrator.";

      await review.save();

      await recalculateHomestayRating(
        review.homestayId
      );

      return res.status(200).json({
        success: true,
        message:
          "Review rejected successfully.",
        review,
      });
    } catch (error) {
      console.error(
        "Reject review error:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          "Failed to reject review.",
      });
    }
  };


  // =====================================================
// RECALCULATE HOMESTAY RATING
// =====================================================

const recalculateHomestayRating =
  async (
    homestayId
  ) => {
    const result =
      await Review.aggregate([
        {
          $match: {
            homestayId:
              homestayId,

            status:
              "approved",
          },
        },

        {
          $group: {
            _id:
              "$homestayId",

            averageRating: {
              $avg:
                "$rating",
            },

            reviewCount: {
              $sum: 1,
            },
          },
        },
      ]);

    if (
      !result.length
    ) {
      await Homestay.findByIdAndUpdate(
        homestayId,
        {
          averageRating: 0,
          reviewCount: 0,
        }
      );

      return;
    }

    const {
      averageRating,
      reviewCount,
    } = result[0];

    await Homestay.findByIdAndUpdate(
      homestayId,
      {
        averageRating:
          Math.round(
            averageRating *
              10
          ) / 10,

        reviewCount,
      }
    );
  };