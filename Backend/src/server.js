
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

import express from "express";
import cors from "cors";

import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import homestayRoutes from "./routes/homestayRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js"; // <-- Added

import guideRoutes from "./routes/guideRoutes.js";

import recommendationRoutes from "./routes/recommendationRoutes.js";

import assistantRoutes from "./routes/assistantRoutes.js";

import reviewRoutes from "./routes/reviewRoutes.js";

import notificationRoutes from "./routes/notificationRoutes.js";

import {
  securityHeaders,
  apiRateLimiter,
  corsOptions,
  preventParameterPollution,
} from "./middleware/securityMiddleware.js";

import {
  requestLogger,
} from "./middleware/requestLogger.js";

import {
  notFoundHandler,
  errorHandler,
} from "./middleware/errorMiddleware.js";

console.log("RAZORPAY_KEY_ID =", process.env.RAZORPAY_KEY_ID);
console.log(
  "RAZORPAY_KEY_SECRET exists =",
  !!process.env.RAZORPAY_KEY_SECRET
);

// Connect to MongoDB
connectDB();

const app = express();


app.use(
  securityHeaders
);

app.use(
  cors(
    corsOptions
  )
);

app.use(
  preventParameterPollution
);

app.use(
  express.json({
    limit: "1mb",
  })
);

app.use(
  express.urlencoded({
    extended: true,

    limit: "1mb",
  })
);

app.use(
  requestLogger
);

app.use(
  "/api",
  apiRateLimiter
);

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());

// Health Check Route
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Atithi API is running",
  });
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/homestays", homestayRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/payments", paymentRoutes); // <-- Added
app.use(
  "/api/guides",
  guideRoutes
);
app.use(
  "/api/recommendations",
  recommendationRoutes
);

app.use(
  "/api/assistant",
  assistantRoutes
);

app.use(
  "/api/reviews",
  reviewRoutes
);

app.use(
  "/api/notifications",
  notificationRoutes
);

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Atithi backend running on port ${PORT}`);
});


