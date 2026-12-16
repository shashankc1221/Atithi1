import mongoose from "mongoose";

const guidePlaceSchema =
  new mongoose.Schema(
    {
      name: {
        type: String,
        required: true,
        trim: true,
      },

      category: {
        type: String,
        enum: [
          "see",
          "eat",
          "do",
        ],
        required: true,
      },

      shortDescription: {
        type: String,
        required: true,
        trim: true,
      },

      story: {
        type: String,
        required: true,
        trim: true,
      },

      whatToDo: [
        {
          type: String,
          trim: true,
        },
      ],

      nextStop: {
        type: String,
        default: "",
        trim: true,
      },

      address: {
        type: String,
        default: "",
        trim: true,
      },

      images: [
        {
          type: String,
          trim: true,
        },
      ],

      latitude: {
        type: Number,
        default: null,
      },

      longitude: {
        type: Number,
        default: null,
      },

      estimatedTimeMinutes: {
        type: Number,
        default: 60,
        min: 1,
      },

      bestTime: {
        type: String,
        default: "",
        trim: true,
      },

      entryFee: {
        type: Number,
        default: 0,
        min: 0,
      },

      mood: [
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

      tags: [
        {
          type: String,
          trim: true,
        },
      ],

      order: {
        type: Number,
        default: 0,
      },

      isActive: {
        type: Boolean,
        default: true,
      },
    },
    {
      _id: true,
    }
  );

const guideSchema =
  new mongoose.Schema(
    {
      destination: {
        type: String,
        required: true,
        trim: true,
      },

      city: {
        type: String,
        required: true,
        trim: true,
      },

      state: {
        type: String,
        required: true,
        trim: true,
      },

      country: {
        type: String,
        default: "India",
        trim: true,
      },

      title: {
        type: String,
        required: true,
        trim: true,
      },

      subtitle: {
        type: String,
        default: "",
        trim: true,
      },

      introduction: {
        type: String,
        required: true,
        trim: true,
      },

      coverImage: {
        type: String,
        default: "",
        trim: true,
      },

      estimatedDurationHours: {
        type: Number,
        default: 4,
        min: 1,
      },

      places: [
        guidePlaceSchema,
      ],

      isPublished: {
        type: Boolean,
        default: false,
      },
    },
    {
      timestamps: true,
    }
  );

guideSchema.index({
  city: 1,
  state: 1,
});

guideSchema.index({
  destination: 1,
});

export default mongoose.model(
  "Guide",
  guideSchema
);