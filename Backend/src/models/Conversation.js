import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      enum: [
        "user",
        "assistant",
      ],
      required: true,
    },

    content: {
      type: String,
      required: true,
      trim: true,
    },

    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    _id: false,
  }
);

const conversationSchema =
  new mongoose.Schema(
    {
      travelerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true,
      },

      guideId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Guide",
        required: true,
      },

      destination: {
        type: String,
        required: true,
        trim: true,
      },

      messages: {
        type: [messageSchema],
        default: [],
      },

      lastPreferences: {
        availableTimeMinutes: {
          type: Number,
          default: null,
        },

        moods: {
          type: [String],
          default: [],
        },

        interests: {
          type: [String],
          default: [],
        },

        travelStyle: {
          type: String,
          default: "balanced",
        },
      },

      lastItinerary: {
        type: Array,
        default: [],
      },
    },
    {
      timestamps: true,
    }
  );

const Conversation =
  mongoose.model(
    "Conversation",
    conversationSchema
  );

export default Conversation;