// import Notification from "../models/Notification.js";

// // =====================================================
// // CREATE NOTIFICATION
// // =====================================================

// export const createNotification =
//   async ({
//     recipientId,
//     type,
//     title,
//     message,
//     resourceType = null,
//     resourceId = null,
//     actionUrl = null,
//   }) => {
//     if (!recipientId) {
//       throw new Error(
//         "Notification recipient is required."
//       );
//     }

//     if (!type) {
//       throw new Error(
//         "Notification type is required."
//       );
//     }

//     if (!title) {
//       throw new Error(
//         "Notification title is required."
//       );
//     }

//     if (!message) {
//       throw new Error(
//         "Notification message is required."
//       );
//     }

//     const notification =
//       await Notification.create({
//         recipientId,

//         type,

//         title:
//           title.trim(),

//         message:
//           message.trim(),

//         resourceType,

//         resourceId,

//         actionUrl,

//       });

//     return notification;
//   };

// // =====================================================
// // BOOKING CREATED
// // =====================================================

// export const notifyBookingCreated =
//   async ({
//     travelerId,
//     bookingId,
//     homestayName,
//   }) => {
//     return createNotification({
//       recipientId:
//         travelerId,

//       type:
//         "booking_created",

//       title:
//         "Booking request created",

//       message:
//         `Your booking request for ${homestayName} has been created successfully.`,

//       resourceType:
//         "booking",

//       resourceId:
//         bookingId,

//       actionUrl:
//         `/bookings/${bookingId}`,
//     });
//   };

// // =====================================================
// // BOOKING CONFIRMED
// // =====================================================

// export const notifyBookingConfirmed =
//   async ({
//     travelerId,
//     bookingId,
//     homestayName,
//   }) => {
//     return createNotification({
//       recipientId:
//         travelerId,

//       type:
//         "booking_confirmed",

//       title:
//         "Booking confirmed",

//       message:
//         `Your stay at ${homestayName} has been confirmed.`,

//       resourceType:
//         "booking",

//       resourceId:
//         bookingId,

//       actionUrl:
//         `/bookings/${bookingId}`,
//     });
//   };

// // =====================================================
// // BOOKING CANCELLED
// // =====================================================

// export const notifyBookingCancelled =
//   async ({
//     travelerId,
//     bookingId,
//     homestayName,
//   }) => {
//     return createNotification({
//       recipientId:
//         travelerId,

//       type:
//         "booking_cancelled",

//       title:
//         "Booking cancelled",

//       message:
//         `Your booking for ${homestayName} has been cancelled.`,

//       resourceType:
//         "booking",

//       resourceId:
//         bookingId,

//       actionUrl:
//         `/bookings/${bookingId}`,
//     });
//   };

// // =====================================================
// // PAYMENT SUCCESS
// // =====================================================

// export const notifyPaymentSuccess =
//   async ({
//     travelerId,
//     bookingId,
//     amount,
//   }) => {
//     return createNotification({
//       recipientId:
//         travelerId,

//       type:
//         "payment_success",

//       title:
//         "Payment successful",

//       message:
//         `Your payment of ₹${amount} was successfully received.`,

//       resourceType:
//         "payment",

//       resourceId:
//         bookingId,

//       actionUrl:
//         `/bookings/${bookingId}`,
//     });
//   };

// // =====================================================
// // PAYMENT FAILED
// // =====================================================

// export const notifyPaymentFailed =
//   async ({
//     travelerId,
//     bookingId,
//   }) => {
//     return createNotification({
//       recipientId:
//         travelerId,

//       type:
//         "payment_failed",

//       title:
//         "Payment failed",

//       message:
//         "Your payment could not be completed. Please try again.",

//       resourceType:
//         "payment",

//       resourceId:
//         bookingId,

//       actionUrl:
//         `/bookings/${bookingId}`,
//     });
//   };

// // =====================================================
// // GUIDE UNLOCKED
// // =====================================================

// export const notifyGuideUnlocked =
//   async ({
//     travelerId,
//     guideId,
//     destination,
//   }) => {
//     return createNotification({
//       recipientId:
//         travelerId,

//       type:
//         "guide_unlocked",

//       title:
//         "Your travel guide is unlocked",

//       message:
//         `Your verified ${destination} travel guide is now available.`,

//       resourceType:
//         "guide",

//       resourceId:
//         guideId,

//       actionUrl:
//         `/travel-guide/${guideId}`,
//     });
//   };

// // =====================================================
// // REVIEW SUBMITTED
// // =====================================================

// export const notifyReviewSubmitted =
//   async ({
//     travelerId,
//     reviewId,
//   }) => {
//     return createNotification({
//       recipientId:
//         travelerId,

//       type:
//         "review_submitted",

//       title:
//         "Review submitted",

//       message:
//         "Your review has been submitted and is awaiting moderation.",

//       resourceType:
//         "review",

//       resourceId:
//         reviewId,

//       actionUrl:
//         "/my-reviews",
//     });
//   };

// // =====================================================
// // REVIEW APPROVED
// // =====================================================

// export const notifyReviewApproved =
//   async ({
//     travelerId,
//     reviewId,
//   }) => {
//     return createNotification({
//       recipientId:
//         travelerId,

//       type:
//         "review_approved",

//       title:
//         "Your review was approved",

//       message:
//         "Your Atithi review has been approved and is now visible to travelers.",

//       resourceType:
//         "review",

//       resourceId:
//         reviewId,

//       actionUrl:
//         "/my-reviews",
//     });
//   };

// // =====================================================
// // REVIEW REJECTED
// // =====================================================

// export const notifyReviewRejected =
//   async ({
//     travelerId,
//     reviewId,
//   }) => {
//     return createNotification({
//       recipientId:
//         travelerId,

//       type:
//         "review_rejected",

//       title:
//         "Review needs attention",

//       message:
//         "Your review was not approved. Please check the review details.",

//       resourceType:
//         "review",

//       resourceId:
//         reviewId,

//       actionUrl:
//         "/my-reviews",
//     });
//   };

// // =====================================================
// // HOST BOOKING NOTIFICATION
// // =====================================================

// export const notifyHostBooking =
//   async ({
//     hostId,
//     bookingId,
//     homestayName,
//   }) => {
//     return createNotification({
//       recipientId:
//         hostId,

//       type:
//         "host_booking",

//       title:
//         "New booking received",

//       message:
//         `You have received a new booking for ${homestayName}.`,

//       resourceType:
//         "booking",

//       resourceId:
//         bookingId,

//       actionUrl:
//         `/host/bookings/${bookingId}`,
//     });
//   };


import Notification from "../models/Notification.js";

// =====================================================
// CREATE NOTIFICATION
// =====================================================

export const createNotification = async ({
  recipientId,
  type,
  title,
  message,
  resourceType = null,
  resourceId = null,
  actionUrl = null,
}) => {
  if (!recipientId) {
    throw new Error("Notification recipient is required.");
  }

  if (!type) {
    throw new Error("Notification type is required.");
  }

  if (!title) {
    throw new Error("Notification title is required.");
  }

  if (!message) {
    throw new Error("Notification message is required.");
  }

  // =====================================================
  // CREATE UNIQUE DEDUPE KEY
  // =====================================================

  const dedupeKey = [
    recipientId,
    type,
    resourceType || "none",
    resourceId || "none",
  ].join("-");

  // =====================================================
  // CREATE NOTIFICATION
  // =====================================================

  const notification = await Notification.create({
    recipientId,
    type,
    title: title.trim(),
    message: message.trim(),
    resourceType,
    resourceId,
    actionUrl,
    dedupeKey,
  });

  return notification;
};

// =====================================================
// BOOKING CREATED
// =====================================================

export const notifyBookingCreated = async ({
  travelerId,
  bookingId,
  homestayName,
}) => {
  return createNotification({
    recipientId: travelerId,
    type: "booking_created",
    title: "Booking request created",
    message: `Your booking request for ${homestayName} has been created successfully.`,
    resourceType: "booking",
    resourceId: bookingId,
    actionUrl: `/bookings/${bookingId}`,
  });
};

// =====================================================
// BOOKING CONFIRMED
// =====================================================

export const notifyBookingConfirmed = async ({
  travelerId,
  bookingId,
  homestayName,
}) => {
  return createNotification({
    recipientId: travelerId,
    type: "booking_confirmed",
    title: "Booking confirmed",
    message: `Your stay at ${homestayName} has been confirmed.`,
    resourceType: "booking",
    resourceId: bookingId,
    actionUrl: `/bookings/${bookingId}`,
  });
};

// =====================================================
// BOOKING CANCELLED
// =====================================================

export const notifyBookingCancelled = async ({
  travelerId,
  bookingId,
  homestayName,
}) => {
  return createNotification({
    recipientId: travelerId,
    type: "booking_cancelled",
    title: "Booking cancelled",
    message: `Your booking for ${homestayName} has been cancelled.`,
    resourceType: "booking",
    resourceId: bookingId,
    actionUrl: `/bookings/${bookingId}`,
  });
};

// =====================================================
// PAYMENT SUCCESS
// =====================================================

export const notifyPaymentSuccess = async ({
  travelerId,
  bookingId,
  amount,
}) => {
  return createNotification({
    recipientId: travelerId,
    type: "payment_success",
    title: "Payment successful",
    message: `Your payment of ₹${amount} was successfully received.`,
    resourceType: "payment",
    resourceId: bookingId,
    actionUrl: `/bookings/${bookingId}`,
  });
};

// =====================================================
// PAYMENT FAILED
// =====================================================

export const notifyPaymentFailed = async ({
  travelerId,
  bookingId,
}) => {
  return createNotification({
    recipientId: travelerId,
    type: "payment_failed",
    title: "Payment failed",
    message: "Your payment could not be completed. Please try again.",
    resourceType: "payment",
    resourceId: bookingId,
    actionUrl: `/bookings/${bookingId}`,
  });
};

// =====================================================
// GUIDE UNLOCKED
// =====================================================

export const notifyGuideUnlocked = async ({
  travelerId,
  guideId,
  destination,
}) => {
  return createNotification({
    recipientId: travelerId,
    type: "guide_unlocked",
    title: "Your travel guide is unlocked",
    message: `Your verified ${destination} travel guide is now available.`,
    resourceType: "guide",
    resourceId: guideId,
    actionUrl: `/travel-guide/${guideId}`,
  });
};

// =====================================================
// REVIEW SUBMITTED
// =====================================================

export const notifyReviewSubmitted = async ({
  travelerId,
  reviewId,
}) => {
  return createNotification({
    recipientId: travelerId,
    type: "review_submitted",
    title: "Review submitted",
    message: "Your review has been submitted and is awaiting moderation.",
    resourceType: "review",
    resourceId: reviewId,
    actionUrl: "/my-reviews",
  });
};

// =====================================================
// REVIEW APPROVED
// =====================================================

export const notifyReviewApproved = async ({
  travelerId,
  reviewId,
}) => {
  return createNotification({
    recipientId: travelerId,
    type: "review_approved",
    title: "Your review was approved",
    message:
      "Your Atithi review has been approved and is now visible to travelers.",
    resourceType: "review",
    resourceId: reviewId,
    actionUrl: "/my-reviews",
  });
};

// =====================================================
// REVIEW REJECTED
// =====================================================

export const notifyReviewRejected = async ({
  travelerId,
  reviewId,
}) => {
  return createNotification({
    recipientId: travelerId,
    type: "review_rejected",
    title: "Review needs attention",
    message:
      "Your review was not approved. Please check the review details.",
    resourceType: "review",
    resourceId: reviewId,
    actionUrl: "/my-reviews",
  });
};

// =====================================================
// HOST BOOKING NOTIFICATION
// =====================================================

export const notifyHostBooking = async ({
  hostId,
  bookingId,
  homestayName,
}) => {
  return createNotification({
    recipientId: hostId,
    type: "host_booking",
    title: "New booking received",
    message: `You have received a new booking for ${homestayName}.`,
    resourceType: "booking",
    resourceId: bookingId,
    actionUrl: `/host/bookings/${bookingId}`,
  });
};