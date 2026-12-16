import dotenv from "dotenv";

dotenv.config();

const requiredEnvVariables = [
  "MONGODB_URI",
  "JWT_SECRET",
];

for (const variable of requiredEnvVariables) {
  if (!process.env[variable]) {
    throw new Error(
      `Missing required environment variable: ${variable}`
    );
  }
}

const env = {
  nodeEnv:
    process.env.NODE_ENV ||
    "development",

  port:
    Number(
      process.env.PORT
    ) || 5000,

  mongoUri:
    process.env.MONGO_URI,

  jwtSecret:
    process.env.JWT_SECRET,

  jwtExpiresIn:
    process.env.JWT_EXPIRES_IN ||
    "7d",

  frontendUrl:
    process.env.FRONTEND_URL ||
    "http://localhost:5173",

  openaiApiKey:
    process.env.OPENAI_API_KEY ||
    "",

  openaiModel:
    process.env.OPENAI_MODEL ||
    "",

  razorpayKeyId:
    process.env.RAZORPAY_KEY_ID ||
    "",

  razorpayKeySecret:
    process.env.RAZORPAY_KEY_SECRET ||
    "",

  isProduction:
    process.env.NODE_ENV ===
    "production",
};

export default env;