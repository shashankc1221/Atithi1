import dotenv from "dotenv";
dotenv.config();


import Razorpay from "razorpay";
import crypto from "crypto";

import Booking from "../models/Booking.js";

import {
  notifyPaymentSuccess,
  notifyPaymentFailed,
} from "../services/notificationService.js";

const razorpay = new Razorpay({
  key_id:
    process.env.RAZORPAY_KEY_ID,

  key_secret:
    process.env.RAZORPAY_KEY_SECRET,
});

// =====================================================
// CREATE RAZORPAY ORDER
// =====================================================

export const createPaymentOrder =
  async (req, res) => {
    try {
      const {
        bookingId,
      } = req.body;

      if (!bookingId) {
        return res.status(400).json({
          success: false,
          message:
            "Booking ID is required",
        });
      }

      const booking =
        await Booking.findOne({
          _id: bookingId,
          travelerId: req.user.id,
        });

        const conflictingBooking =
  await Booking.findOne({
    _id: {
      $ne: booking._id,
    },

    homestayId:
      booking.homestayId,

    status: {
      $in: [
        "pending_payment",
        "confirmed",
      ],
    },

    checkIn: {
      $lt: booking.checkOut,
    },

    checkOut: {
      $gt: booking.checkIn,
    },
  });

if (conflictingBooking) {
  booking.status =
    "cancelled";

  booking.cancellationReason =
    "Dates were booked by another traveler";

  await booking.save();

  return res.status(409).json({
    success: false,
    message:
      "These dates are no longer available.",
  });
}

      if (!booking) {
        return res.status(404).json({
          success: false,
          message:
            "Booking not found",
        });
      }

      if (
        booking.status ===
        "cancelled"
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Cancelled booking cannot be paid",
        });
      }

      if (
        booking.paymentStatus ===
        "paid"
      ) {
        return res.status(400).json({
          success: false,
          message:
            "This booking is already paid",
        });
      }

      /*
       * Amount is calculated from the database.
       * Never trust an amount sent from frontend.
       */

      const amountInPaise =
        Math.round(
          booking.totalAmount * 100
        );

      const razorpayOrder =
        await razorpay.orders.create({
          amount:
            amountInPaise,

          currency:
            booking.currency,

          receipt:
            booking.bookingId,

          notes: {
            bookingId:
              booking._id.toString(),

            travelerId:
              booking.travelerId.toString(),

            homestayId:
              booking.homestayId.toString(),
          },

          payment_capture: 1,
        });

      booking.razorpayOrderId =
        razorpayOrder.id;

      await booking.save();

      return res.status(200).json({
        success: true,

        key:
          process.env
            .RAZORPAY_KEY_ID,

        order: {
          id:
            razorpayOrder.id,

          amount:
            razorpayOrder.amount,

          currency:
            razorpayOrder.currency,
        },

        booking: {
          id:
            booking._id,

          bookingId:
            booking.bookingId,

          totalAmount:
            booking.totalAmount,
        },
      });
    } catch (error) {
  console.error("========== PAYMENT ERROR ==========");
  console.error(error);
  console.error(error.message);
  console.error(error.stack);

  return res.status(500).json({
    success: false,
    message: error.message,
  });
}
  };

// =====================================================
// VERIFY PAYMENT
// =====================================================

export const verifyPayment =
  async (req, res) => {
    try {
      const {
        bookingId,
        razorpayPaymentId,
        razorpayOrderId,
        razorpaySignature,
      } = req.body;

      if (
        !bookingId ||
        !razorpayPaymentId ||
        !razorpayOrderId ||
        !razorpaySignature
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Payment verification data is incomplete",
        });
      }

      /*
       * IMPORTANT:
       *
       * Find the booking using our own database ID.
       * We do NOT trust the order ID from frontend
       * as the source of truth.
       */

      const booking =
        await Booking.findOne({
          _id: bookingId,
          travelerId: req.user.id,
        });

      if (!booking) {
        return res.status(404).json({
          success: false,
          message:
            "Booking not found",
        });
      }

      if (
        booking.paymentStatus ===
        "paid"
      ) {
        return res.status(200).json({
          success: true,
          message:
            "Payment already verified",
          booking,
        });
      }

      /*
       * The order stored in our DB must match
       * the order returned by Razorpay.
       */

      if (
        booking.razorpayOrderId !==
        razorpayOrderId
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Payment order mismatch",
        });
      }

      /*
       * HMAC-SHA256
       *
       * order_id + "|" + payment_id
       */

      const generatedSignature =
        crypto
          .createHmac(
            "sha256",
            process.env
              .RAZORPAY_KEY_SECRET
          )
          .update(
            `${booking.razorpayOrderId}|${razorpayPaymentId}`
          )
          .digest("hex");

      /*
       * Timing-safe comparison.
       */

      const generatedBuffer =
        Buffer.from(
          generatedSignature
        );

      const receivedBuffer =
        Buffer.from(
          razorpaySignature
        );

      if (
        generatedBuffer.length !==
        receivedBuffer.length
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Invalid payment signature",
        });
      }

      const signatureValid =
        crypto.timingSafeEqual(
          generatedBuffer,
          receivedBuffer
        );

      if (!signatureValid) {
        booking.paymentStatus =
          "failed";

        await booking.save();

          await notifyPaymentFailed({
    travelerId: booking.travelerId,
    bookingId: booking._id,
  });

        return res.status(400).json({
          success: false,
          message:
            "Payment verification failed",
        });
      }

      /*
       * Payment is authentic.
       */

      booking.razorpayPaymentId =
        razorpayPaymentId;

      booking.razorpaySignature =
        razorpaySignature;

      booking.paymentStatus =
        "paid";

      booking.status =
        "confirmed";

      booking.paidAt =
        new Date();

      await booking.save();

      await notifyPaymentSuccess({
  travelerId: booking.travelerId,
  bookingId: booking._id,
  amount: booking.totalAmount,
});

      const populatedBooking =
        await Booking.findById(
          booking._id
        )
          .populate(
            "homestayId",
            "name location images pricePerNight"
          )
          .populate(
            "travelerId",
            "name email"
          )
          .populate(
            "hostId",
            "name email"
          );

      return res.status(200).json({
        success: true,

        message:
          "Payment verified successfully",

        booking:
          populatedBooking,
      });
    } catch (error) {
      console.error(
        "Verify payment error:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          "Unable to verify payment",
      });
    }
  };