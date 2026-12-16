import helmet from "helmet";

import rateLimit from "express-rate-limit";

import cors from "cors";

import hpp from "hpp";

import env from "../config/env.js";

export const securityHeaders =
  helmet();

export const apiRateLimiter =
  rateLimit({
    windowMs:
      15 * 60 * 1000,

    max: 300,

    standardHeaders:
      true,

    legacyHeaders:
      false,

    message: {
      success: false,

      message:
        "Too many requests. Please try again later.",
    },
  });

export const authRateLimiter =
  rateLimit({
    windowMs:
      15 * 60 * 1000,

    max: 10,

    standardHeaders:
      true,

    legacyHeaders:
      false,

    message: {
      success: false,

      message:
        "Too many authentication attempts. Please try again later.",
    },
  });

export const corsOptions = {
  origin:
    env.frontendUrl,

  credentials:
    true,

  methods: [
    "GET",
    "POST",
    "PUT",
    "PATCH",
    "DELETE",
    "OPTIONS",
  ],

  allowedHeaders: [
    "Content-Type",
    "Authorization",
  ],
};

export const preventParameterPollution =
  hpp();