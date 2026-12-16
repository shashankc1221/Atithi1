import Guide from "../models/Guide.js";
import Booking from "../models/Booking.js";
import TravelerPreference from "../models/TravelerPreference.js";

import {
  buildItinerary,
} from "../services/recommendationService.js";

// =====================================================
// SAVE / UPDATE PREFERENCES
// =====================================================

export const savePreferences =
  async (
    req,
    res
  ) => {
    try {
      const {
        availableTimeMinutes,
        moods,
        interests,
        travelStyle,
      } = req.body;

      if (
        !availableTimeMinutes
      ) {
        return res
          .status(400)
          .json({
            success: false,
            message:
              "Available time is required",
          });
      }

      const preferences =
        await TravelerPreference.findOneAndUpdate(
          {
            travelerId:
              req.user.id,
          },
          {
            travelerId:
              req.user.id,

            availableTimeMinutes:
              Number(
                availableTimeMinutes
              ),

            moods:
              moods || [],

            interests:
              interests || [],

            travelStyle:
              travelStyle ||
              "balanced",
          },
          {
            new: true,
            upsert: true,
            runValidators: true,
          }
        );

      return res
        .status(200)
        .json({
          success: true,
          message:
            "Travel preferences saved",
          preferences,
        });
    } catch (error) {
      console.error(
        "Save preferences error:",
        error
      );

      return res
        .status(500)
        .json({
          success: false,
          message:
            "Failed to save travel preferences",
        });
    }
  };

// =====================================================
// GET MY PREFERENCES
// =====================================================

export const getMyPreferences =
  async (
    req,
    res
  ) => {
    try {
      const preferences =
        await TravelerPreference.findOne(
          {
            travelerId:
              req.user.id,
          }
        );

      return res
        .status(200)
        .json({
          success: true,
          preferences:
            preferences ||
            null,
        });
    } catch (error) {
      console.error(
        "Get preferences error:",
        error
      );

      return res
        .status(500)
        .json({
          success: false,
          message:
            "Failed to fetch preferences",
        });
    }
  };

// =====================================================
// GENERATE PERSONALIZED GUIDE
// =====================================================

export const generatePersonalizedGuide =
  async (
    req,
    res
  ) => {
    try {
      const {
        guideId,
      } = req.body;

      if (!guideId) {
        return res
          .status(400)
          .json({
            success: false,
            message:
              "Guide ID is required",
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
              "Guide not found",
          });
      }

      // -------------------------------------------------
      // CHECK BOOKING ACCESS
      // -------------------------------------------------

      const bookings =
        await Booking.find({
          travelerId:
            req.user.id,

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

      const hasAccess =
        bookings.some(
          (booking) => {
            const homestay =
              booking.homestayId;

            if (
              !homestay
            ) {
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
                guide.city ||
                  ""
              )
                .trim()
                .toLowerCase();

            const guideState =
              String(
                guide.state ||
                  ""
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

      if (!hasAccess) {
        return res
          .status(403)
          .json({
            success: false,
            code:
              "GUIDE_LOCKED",
            message:
              "You need a confirmed paid Atithi booking in this destination.",
          });
      }

      // -------------------------------------------------
      // FIND PREFERENCES
      // -------------------------------------------------

      const preferences =
        await TravelerPreference.findOne(
          {
            travelerId:
              req.user.id,
          }
        );

      if (!preferences) {
        return res
          .status(400)
          .json({
            success: false,
            code:
              "PREFERENCES_REQUIRED",
            message:
              "Please select your travel preferences first.",
          });
      }

      // -------------------------------------------------
      // GENERATE
      // -------------------------------------------------

      const itinerary =
        buildItinerary(
          guide.places,
          preferences
        );

      const totalMinutes =
        itinerary.reduce(
          (
            total,
            place
          ) =>
            total +
            Number(
              place
                .estimatedTimeMinutes ||
                0
            ),
          0
        );

      return res
        .status(200)
        .json({
          success: true,

          guide: {
            id: guide._id,
            destination:
              guide.destination,
            city:
              guide.city,
            state:
              guide.state,
            title:
              guide.title,
            subtitle:
              guide.subtitle,
            coverImage:
              guide.coverImage,
          },

          preferences,

          itinerary,

          summary: {
            places:
              itinerary.length,

            totalMinutes,

            availableMinutes:
              preferences.availableTimeMinutes,
          },
        });
    } catch (error) {
      console.error(
        "Generate personalized guide error:",
        error
      );

      return res
        .status(500)
        .json({
          success: false,
          message:
            "Failed to generate personalized guide",
        });
    }
  };