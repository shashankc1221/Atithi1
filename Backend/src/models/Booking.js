// import mongoose from "mongoose";

// const bookingSchema = new mongoose.Schema(
//   {
//     bookingId: {
//       type: String,
//       unique: true,
//       required: true,
//     },

//     travelerId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true,
//     },

//     homestayId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Homestay",
//       required: true,
//     },

//     hostId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true,
//     },

//     checkIn: {
//       type: Date,
//       required: true,
//     },

//     checkOut: {
//       type: Date,
//       required: true,
//     },

//     guests: {
//       type: Number,
//       required: true,
//       min: 1,
//     },

//     nights: {
//       type: Number,
//       required: true,
//       min: 1,
//     },

//     pricePerNight: {
//       type: Number,
//       required: true,
//       min: 0,
//     },

//     subtotal: {
//       type: Number,
//       required: true,
//       min: 0,
//     },

//     platformFee: {
//       type: Number,
//       default: 0,
//       min: 0,
//     },

//     totalAmount: {
//       type: Number,
//       required: true,
//       min: 0,
//     },

//     status: {
//       type: String,
//       enum: [
//         "pending_payment",
//         "confirmed",
//         "cancelled",
//         "completed",
//       ],
//       default: "pending_payment",
//     },

//     paymentStatus: {
//       type: String,
//       enum: [
//         "pending",
//         "paid",
//         "failed",
//         "refunded",
//       ],
//       default: "pending",
//     },

//     cancellationReason: {
//       type: String,
//       default: "",
//     },
//   },
//   {
//     timestamps: true,
//   }
// );

// bookingSchema.index({
//   homestayId: 1,
//   checkIn: 1,
//   checkOut: 1,
// });

// bookingSchema.index({
//   travelerId: 1,
//   createdAt: -1,
// });

// bookingSchema.index({
//   hostId: 1,
//   createdAt: -1,
// });

// export default mongoose.model("Booking", bookingSchema);


import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    bookingId: {
      type: String,
      unique: true,
      required: true,
    },

    travelerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    homestayId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Homestay",
      required: true,
    },

    hostId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    checkIn: {
      type: Date,
      required: true,
    },

    checkOut: {
      type: Date,
      required: true,
    },

    guests: {
      type: Number,
      required: true,
      min: 1,
    },

    nights: {
      type: Number,
      required: true,
      min: 1,
    },

    pricePerNight: {
      type: Number,
      required: true,
      min: 0,
    },

    subtotal: {
      type: Number,
      required: true,
      min: 0,
    },

    platformFee: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalAmount: {
      type: Number,
      required: true,
      min: 0,
    },

    currency: {
      type: String,
      default: "INR",
    },

    // -------------------------------
    // Booking status
    // -------------------------------

    status: {
      type: String,
      enum: [
        "pending_payment",
        "confirmed",
        "cancelled",
        "completed",
      ],
      default: "pending_payment",
    },

    // -------------------------------
    // Payment status
    // -------------------------------

    paymentStatus: {
      type: String,
      enum: [
        "pending",
        "paid",
        "failed",
        "refunded",
      ],
      default: "pending",
    },

    // -------------------------------
    // Razorpay details
    // -------------------------------

    razorpayOrderId: {
      type: String,
      default: null,
    },

    razorpayPaymentId: {
      type: String,
      default: null,
    },

    razorpaySignature: {
      type: String,
      default: null,
    },

    paidAt: {
      type: Date,
      default: null,
    },

    // -------------------------------
    // Cancellation
    // -------------------------------

    cancellationReason: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

bookingSchema.index({
  homestayId: 1,
  checkIn: 1,
  checkOut: 1,
});

bookingSchema.index({
  travelerId: 1,
  createdAt: -1,
});

bookingSchema.index({
  hostId: 1,
  createdAt: -1,
});

bookingSchema.index({
  razorpayOrderId: 1,
});

bookingSchema.index({
  razorpayPaymentId: 1,
});

export default mongoose.model(
  "Booking",
  bookingSchema
);