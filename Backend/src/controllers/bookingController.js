import Booking from "../models/Booking.js";
import Homestay from "../models/Homestay.js";

import {
  notifyBookingCreated,
  notifyBookingConfirmed,
  notifyBookingCancelled,
  notifyHostBooking,
} from "../services/notificationService.js";

import {
  generateBookingId,
} from "../utils/bookingId.js";

import {
  calculateNights,
  startOfDay,
} from "../utils/dateUtils.js";

// =====================================================
// CHECK AVAILABILITY
// =====================================================

export const checkAvailability = async (
  req,
  res
) => {
  try {
    const {
      homestayId,
      checkIn,
      checkOut,
      guests,
    } = req.query;

    if (
      !homestayId ||
      !checkIn ||
      !checkOut ||
      !guests
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Homestay, check-in, check-out and guests are required",
      });
    }

    const homestay =
      await Homestay.findOne({
        _id: homestayId,
        verificationStatus: "verified",
        isActive: true,
      });

    if (!homestay) {
      return res.status(404).json({
        success: false,
        message:
          "Verified homestay not found",
      });
    }

    const start = startOfDay(checkIn);
    const end = startOfDay(checkOut);

    if (
      Number.isNaN(start.getTime()) ||
      Number.isNaN(end.getTime())
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid dates",
      });
    }

    if (end <= start) {
      return res.status(400).json({
        success: false,
        message:
          "Check-out must be after check-in",
      });
    }

    const guestCount = Number(guests);

    if (
      !Number.isInteger(guestCount) ||
      guestCount < 1
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid guest count",
      });
    }

    if (
      guestCount >
      homestay.maxGuests
    ) {
      return res.status(400).json({
        success: false,
        message: `This homestay allows maximum ${homestay.maxGuests} guests`,
      });
    }

    const conflictingBooking =
      await Booking.findOne({
        homestayId,

        status: {
          $in: [
            "pending_payment",
            "confirmed",
          ],
        },

        checkIn: {
          $lt: end,
        },

        checkOut: {
          $gt: start,
        },
      });

    if (conflictingBooking) {
      return res.status(200).json({
        success: true,
        available: false,
        message:
          "Homestay is not available for these dates",
      });
    }

    const nights = calculateNights(
      start,
      end
    );

    const subtotal =
      nights *
      homestay.pricePerNight;

    const platformFee =
      Math.round(subtotal * 0.05);

    const totalAmount =
      subtotal + platformFee;

    return res.status(200).json({
      success: true,
      available: true,

      bookingSummary: {
        checkIn: start,
        checkOut: end,
        guests: guestCount,
        nights,
        pricePerNight:
          homestay.pricePerNight,
        subtotal,
        platformFee,
        totalAmount,
      },
    });
  } catch (error) {
    console.error(
      "Check availability error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to check availability",
    });
  }
};

// =====================================================
// CREATE BOOKING
// =====================================================

export const createBooking = async (
  req,
  res
) => {
  try {
    const {
      homestayId,
      checkIn,
      checkOut,
      guests,
    } = req.body;

    if (
      !homestayId ||
      !checkIn ||
      !checkOut ||
      !guests
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Homestay, dates and guests are required",
      });
    }

    const homestay =
      await Homestay.findOne({
        _id: homestayId,
        verificationStatus: "verified",
        isActive: true,
      });

    if (!homestay) {
      return res.status(404).json({
        success: false,
        message:
          "Verified homestay not found",
      });
    }

    const start = startOfDay(checkIn);
    const end = startOfDay(checkOut);

    if (
      Number.isNaN(start.getTime()) ||
      Number.isNaN(end.getTime())
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking dates",
      });
    }

    if (end <= start) {
      return res.status(400).json({
        success: false,
        message:
          "Check-out must be after check-in",
      });
    }

    const guestCount = Number(guests);

    if (
      !Number.isInteger(guestCount) ||
      guestCount < 1
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid guest count",
      });
    }

    if (
      guestCount >
      homestay.maxGuests
    ) {
      return res.status(400).json({
        success: false,
        message: `Maximum ${homestay.maxGuests} guests allowed`,
      });
    }

    // Check overlapping bookings again.
    // This check MUST happen at booking creation time,
    // not only on the frontend.
    const conflictingBooking =
      await Booking.findOne({
        homestayId,

        status: {
          $in: [
            "pending_payment",
            "confirmed",
          ],
        },

        checkIn: {
          $lt: end,
        },

        checkOut: {
          $gt: start,
        },
      });

    if (conflictingBooking) {
      return res.status(409).json({
        success: false,
        message:
          "Sorry, this homestay was booked for the selected dates",
      });
    }

    const nights = calculateNights(
      start,
      end
    );

    const subtotal =
      nights *
      homestay.pricePerNight;

    const platformFee =
      Math.round(subtotal * 0.05);

    const totalAmount =
      subtotal + platformFee;

    const booking =
      await Booking.create({
        bookingId:
          generateBookingId(),

        travelerId: req.user.id,

        homestayId:
          homestay._id,

        hostId:
          homestay.hostId,

        checkIn: start,
        checkOut: end,

        guests: guestCount,

        nights,

        pricePerNight:
          homestay.pricePerNight,

        subtotal,

        platformFee,

        totalAmount,

        status:
          "pending_payment",

        paymentStatus:
          "pending",
      });

      await notifyBookingCreated({
  travelerId: booking.travelerId,
  bookingId: booking._id,
  homestayName: homestay.name,
});

await notifyHostBooking({
  hostId: homestay.hostId,
  bookingId: booking._id,
  homestayName: homestay.name,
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
          "hostId",
          "name email"
        );

    return res.status(201).json({
      success: true,
      message:
        "Booking created successfully",
      booking:
        populatedBooking,
    });
  } catch (error) {
    console.error(
      "Create booking error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to create booking",
    });
  }
};

// =====================================================
// GET MY BOOKINGS
// =====================================================

export const getMyBookings = async (
  req,
  res
) => {
  try {
    const bookings =
      await Booking.find({
        travelerId: req.user.id,
      })
        .populate(
          "homestayId",
          "name location images pricePerNight"
        )
        .populate(
          "hostId",
          "name email"
        )
        .sort({
          createdAt: -1,
        });

    return res.status(200).json({
      success: true,
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    console.error(
      "Get traveler bookings error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to fetch bookings",
    });
  }
};

// =====================================================
// GET HOST BOOKINGS
// =====================================================

export const getHostBookings = async (
  req,
  res
) => {
  try {
    const bookings =
      await Booking.find({
        hostId: req.user.id,
      })
        .populate(
          "travelerId",
          "name email phone"
        )
        .populate(
          "homestayId",
          "name location"
        )
        .sort({
          createdAt: -1,
        });

    return res.status(200).json({
      success: true,
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    console.error(
      "Get host bookings error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to fetch host bookings",
    });
  }
};

// =====================================================
// GET SINGLE BOOKING
// =====================================================

export const getBookingById = async (
  req,
  res
) => {
  try {
    const booking =
      await Booking.findById(
        req.params.id
      )
        .populate(
          "homestayId",
          "name location images pricePerNight amenities"
        )
        .populate(
          "travelerId",
          "name email phone"
        )
        .populate(
          "hostId",
          "name email phone"
        );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message:
          "Booking not found",
      });
    }

    const userId =
      req.user.id.toString();

    const travelerId =
      booking.travelerId._id.toString();

    const hostId =
      booking.hostId._id.toString();

    if (
      userId !== travelerId &&
      userId !== hostId &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        success: false,
        message:
          "You are not authorized to view this booking",
      });
    }

    return res.status(200).json({
      success: true,
      booking,
    });
  } catch (error) {
    console.error(
      "Get booking error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to fetch booking",
    });
  }
};

// =====================================================
// CANCEL BOOKING
// =====================================================

export const cancelBooking = async (
  req,
  res
) => {
  try {
    const {
      reason,
    } = req.body;

    // const booking =
    //   await Booking.findOne({
    //     _id: req.params.id,
    //     travelerId: req.user.id,
    //   });

    const booking =
  await Booking.findOne({
    _id: req.params.id,
    travelerId: req.user.id,
  }).populate(
    "homestayId",
    "name"
  );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message:
          "Booking not found",
      });
    }

    if (
      booking.status ===
        "cancelled" ||
      booking.status ===
        "completed"
    ) {
      return res.status(400).json({
        success: false,
        message:
          "This booking cannot be cancelled",
      });
    }

    booking.status =
      "cancelled";

    booking.cancellationReason =
      reason ||
      "Cancelled by traveler";

    if (
      booking.paymentStatus ===
      "paid"
    ) {
      booking.paymentStatus =
        "refunded";
    }

    await booking.save();

    await notifyBookingCancelled({
  travelerId: booking.travelerId,
  bookingId: booking._id,
  homestayName: booking.homestayId.name,
});
    

    return res.status(200).json({
      success: true,
      message:
        "Booking cancelled successfully",
      booking,
    });
  } catch (error) {
    console.error(
      "Cancel booking error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to cancel booking",
    });
  }
};