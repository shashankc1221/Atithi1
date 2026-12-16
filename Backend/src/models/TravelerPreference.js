import mongoose from "mongoose";

const travelerPreferenceSchema =
  new mongoose.Schema(
    {
      travelerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true,
      },

      availableTimeMinutes: {
        type: Number,
        required: true,
        min: 30,
        max: 1440,
      },

      moods: [
        {
          type: String,
          enum: [
            "relaxed",
            "adventure",
            "culture",
            "foodie",
            "spiritual",
            "family",
            "romantic",
            "photography",
            "history",
          ],
        },
      ],

      interests: [
        {
          type: String,
          enum: [
            "temples",
            "history",
            "culture",
            "food",
            "nature",
            "shopping",
            "photography",
            "architecture",
            "local-life",
            "spirituality",
          ],
        },
      ],

      travelStyle: {
        type: String,
        enum: [
          "slow",
          "balanced",
          "packed",
        ],
        default: "balanced",
      },
    },
    {
      timestamps: true,
    }
  );

export default mongoose.model(
  "TravelerPreference",
  travelerPreferenceSchema
);