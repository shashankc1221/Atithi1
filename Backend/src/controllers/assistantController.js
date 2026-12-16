import Guide from "../models/Guide.js";
import Booking from "../models/Booking.js";
import Conversation from "../models/Conversation.js";
import TravelerPreference from "../models/TravelerPreference.js";

import {
  buildItinerary,
} from "../services/recommendationService.js";

import {
  generateAssistantResponse,
} from "../services/assistantService.js";

// =====================================================
// VERIFY GUIDE ACCESS
// =====================================================

const verifyGuideAccess = async ({
  travelerId,
  guide,
}) => {
  const bookings =
    await Booking.find({
      travelerId,

      status:
        "confirmed",

      paymentStatus:
        "paid",
    }).populate({
      path:
        "homestayId",

      select:
        "name location",
    });

  return bookings.some(
    (booking) => {
      const homestay =
        booking.homestayId;

      if (!homestay) {
        return false;
      }

      const bookingCity =
        String(
          homestay
            .location
            ?.city || ""
        )
          .trim()
          .toLowerCase();

      const bookingState =
        String(
          homestay
            .location
            ?.state || ""
        )
          .trim()
          .toLowerCase();

      const guideCity =
        String(
          guide.city || ""
        )
          .trim()
          .toLowerCase();

      const guideState =
        String(
          guide.state || ""
        )
          .trim()
          .toLowerCase();

      return (
        bookingCity ===
          guideCity &&
        bookingState ===
          guideState
      );
    }
  );
};


const applyItineraryChanges = ({
  itinerary,
  changes,
  guidePlaces,
}) => {
  if (!Array.isArray(itinerary)) {
    return [];
  }

  if (!Array.isArray(changes) || changes.length === 0) {
    return itinerary;
  }

  let updatedItinerary = [...itinerary];

  for (const change of changes) {
    const place = guidePlaces.find(
      (item) =>
        String(item._id) ===
        String(change.placeId)
    );

    if (!place) {
      continue;
    }

    if (change.action === "remove") {
      updatedItinerary =
        updatedItinerary.filter(
          (item) =>
            String(item.placeId || item._id) !==
            String(change.placeId)
        );
    }

    if (change.action === "add") {
      const alreadyExists =
        updatedItinerary.some(
          (item) =>
            String(item.placeId || item._id) ===
            String(change.placeId)
        );

      if (!alreadyExists) {
        updatedItinerary.push({
          placeId: place._id,
          name: place.name,
          category: place.category,
          estimatedTimeMinutes:
            place.estimatedTimeMinutes,
          reason: change.reason,
        });
      }
    }

    if (change.action === "reorder") {
  const currentIndex =
    updatedItinerary.findIndex(
      (item) =>
        String(item.placeId || item._id) ===
        String(change.placeId)
    );

  if (currentIndex !== -1) {
    const [movedPlace] =
      updatedItinerary.splice(
        currentIndex,
        1
      );

    updatedItinerary.unshift(
      movedPlace
    );
  }
}

  }

  return updatedItinerary;
};

// =====================================================
// CHAT
// =====================================================

export const chatWithAssistant =
  async (
    req,
    res
  ) => {
    try {
      const {
        guideId,
        message,
        conversationId,
      } = req.body;

      // -------------------------------------------------
      // VALIDATION
      // -------------------------------------------------

      if (!guideId) {
        return res
          .status(400)
          .json({
            success: false,
            message:
              "Guide ID is required.",
          });
      }

      if (
        !message ||
        !message.trim()
      ) {
        return res
          .status(400)
          .json({
            success: false,
            message:
              "Message is required.",
          });
      }

      if (
        message.length >
        2000
      ) {
        return res
          .status(400)
          .json({
            success: false,
            message:
              "Message is too long. Please keep it under 2000 characters.",
          });
      }

      // -------------------------------------------------
      // FIND GUIDE
      // -------------------------------------------------

      const guide =
        await Guide.findOne({
          _id: guideId,

          isPublished: true,
        });

      if (!guide) {
        return res
          .status(404)
          .json({
            success: false,
            message:
              "Guide not found.",
          });
      }

      // -------------------------------------------------
      // VERIFY ACCESS
      // -------------------------------------------------

      const hasAccess =
        await verifyGuideAccess({
          travelerId:
            req.user.id,

          guide,
        });

      if (!hasAccess) {
        return res
          .status(403)
          .json({
            success: false,

            code:
              "GUIDE_LOCKED",

            message:
              "You need a confirmed paid Atithi booking in this destination to use the travel assistant.",
          });
      }

      // -------------------------------------------------
      // GET PREFERENCES
      // -------------------------------------------------

      const preferences =
        await TravelerPreference.findOne(
          {
            travelerId:
              req.user.id,
          }
        );

      // -------------------------------------------------
      // BUILD BASE ITINERARY
      // -------------------------------------------------

      let itinerary = [];

      if (
        preferences
      ) {
        itinerary =
          buildItinerary(
            guide.places,
            preferences
          );
      }

      // -------------------------------------------------
      // GET / CREATE CONVERSATION
      // -------------------------------------------------

      let conversation;

      if (
        conversationId
      ) {
        conversation =
          await Conversation.findOne(
            {
              _id:
                conversationId,

              travelerId:
                req.user.id,

              guideId,
            }
          );
      }

      if (
        !conversation
      ) {
        conversation =
          await Conversation.create(
            {
              travelerId:
                req.user.id,

              guideId,

              destination:
                guide.destination,

              messages: [],
            }
          );
      }

      // -------------------------------------------------
      // AI
      // -------------------------------------------------

      const aiResponse =
        await generateAssistantResponse(
          {
            userMessage:
              message.trim(),

            guide,

            preferences:
              preferences ||
              {
                availableTimeMinutes:
                  null,

                moods: [],

                interests: [],

                travelStyle:
                  "balanced",
              },

            itinerary,

            conversationHistory:
              conversation.messages,
          }
        );

        const finalItinerary =
  applyItineraryChanges({
    itinerary,
    changes:
      aiResponse.itineraryChanges,
    guidePlaces:
      guide.places,
  });

      // -------------------------------------------------
      // SAVE USER MESSAGE
      // -------------------------------------------------

      conversation.messages.push(
        {
          role: "user",

          content:
            message.trim(),
        }
      );

      // -------------------------------------------------
      // SAVE AI MESSAGE
      // -------------------------------------------------

      conversation.messages.push(
        {
          role:
            "assistant",

          content:
            aiResponse.reply,
        }
      );

      conversation.lastPreferences =
        preferences
          ? {
              availableTimeMinutes:
                preferences.availableTimeMinutes,

              moods:
                preferences.moods,

              interests:
                preferences.interests,

              travelStyle:
                preferences.travelStyle,
            }
          : {
              availableTimeMinutes:
                null,

              moods: [],

              interests: [],

              travelStyle:
                "balanced",
            };

      // conversation.lastItinerary =
      //   itinerary;

      conversation.lastItinerary =
  finalItinerary;

      await conversation.save();

      // -------------------------------------------------
      // RESPONSE
      // -------------------------------------------------

      return res
        .status(200)
        .json({
          success: true,

          conversationId:
            conversation._id,

          response:
            aiResponse,

          itinerary: finalItinerary,

          guide: {
            id:
              guide._id,

            destination:
              guide.destination,

            city:
              guide.city,

            state:
              guide.state,

            title:
              guide.title,
          },
        });
    } catch (error) {
      console.error(
        "Travel assistant error:",
        error
      );

      return res
        .status(500)
        .json({
          success: false,
          message:
            "Unable to process your travel request right now.",
        });
    }
  };


  // =====================================================
// GET CONVERSATION
// =====================================================

export const getConversation =
  async (
    req,
    res
  ) => {
    try {
      const {
        conversationId,
      } = req.params;

      const conversation =
        await Conversation.findOne(
          {
            _id:
              conversationId,

            travelerId:
              req.user.id,
          }
        );

      if (!conversation) {
        return res
          .status(404)
          .json({
            success: false,
            message:
              "Conversation not found.",
          });
      }

      return res
        .status(200)
        .json({
          success: true,
          conversation,
        });
    } catch (error) {
      console.error(
        "Get conversation error:",
        error
      );

      return res
        .status(500)
        .json({
          success: false,
          message:
            "Failed to fetch conversation.",
        });
    }
  };