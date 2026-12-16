import Guide from "../models/Guide.js";
import Booking from "../models/Booking.js";
import Homestay from "../models/Homestay.js";

import {
  notifyGuideUnlocked,
} from "../services/notificationService.js";

// =====================================================
// NORMALIZE DESTINATION
// =====================================================

const normalizeText = (
  value
) => {
  return String(value || "")
    .trim()
    .toLowerCase();
};

// =====================================================
// CHECK GUIDE ACCESS
// =====================================================

const hasGuideAccess = async (
  userId,
  guide
) => {
  const bookings =
    await Booking.find({
      travelerId: userId,

      status: "confirmed",

      paymentStatus: "paid",
    }).populate({
      path: "homestayId",
      select:
        "name location",
    });

  const guideCity =
    normalizeText(
      guide.city
    );

  const guideState =
    normalizeText(
      guide.state
    );

  return bookings.some(
    (booking) => {
      const homestay =
        booking.homestayId;

      if (!homestay) {
        return false;
      }

      const homestayCity =
        normalizeText(
          homestay.location?.city
        );

      const homestayState =
        normalizeText(
          homestay.location?.state
        );

      return (
        homestayCity ===
          guideCity &&
        homestayState ===
          guideState
      );
    }
  );
};

// =====================================================
// GET ALL PUBLISHED GUIDES
// =====================================================

export const getPublishedGuides =
  async (req, res) => {
    try {
      const guides =
        await Guide.find({
          isPublished: true,
        })
          .select(
            "-places.story -places.whatToDo"
          )
          .sort({
            city: 1,
          });

      return res.status(200).json({
        success: true,
        count: guides.length,
        guides,
      });
    } catch (error) {
      console.error(
        "Get guides error:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          "Failed to fetch guides",
      });
    }
  };

// =====================================================
// GET SINGLE GUIDE
// AUTHENTICATED USER
// =====================================================

export const getGuideById =
  async (req, res) => {
    try {
      const guide =
        await Guide.findOne({
          _id: req.params.id,
          isPublished: true,
        });

      if (!guide) {
        return res.status(404).json({
          success: false,
          message:
            "Travel guide not found",
        });
      }

      const access =
        await hasGuideAccess(
          req.user.id,
          guide
        );

      if (!access) {
        return res.status(403).json({
          success: false,
          code: "GUIDE_LOCKED",
          message:
            "This travel guide is available only after a confirmed Atithi booking in this destination.",
        });
      }

      await notifyGuideUnlocked({
  travelerId: req.user.id,
  guideId: guide._id,
  destination: guide.destination,
});

      return res.status(200).json({
        success: true,
        unlocked: true,
        guide,
      });
    } catch (error) {
      console.error(
        "Get guide error:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          "Failed to fetch travel guide",
      });
    }
  };

// =====================================================
// GET GUIDE BY DESTINATION
// =====================================================

export const getGuideByDestination =
  async (req, res) => {
    try {
      const {
        city,
        state,
      } = req.query;

      if (!city) {
        return res.status(400).json({
          success: false,
          message:
            "City is required",
        });
      }

      const query = {
        city: {
          $regex: `^${city}$`,
          $options: "i",
        },

        isPublished: true,
      };

      if (state) {
        query.state = {
          $regex: `^${state}$`,
          $options: "i",
        };
      }

      const guide =
        await Guide.findOne(
          query
        );

      if (!guide) {
        return res.status(404).json({
          success: false,
          message:
            "No guide found for this destination",
        });
      }

      const access =
        await hasGuideAccess(
          req.user.id,
          guide
        );

      return res.status(200).json({
        success: true,
        unlocked: access,

        guide: access
          ? guide
          : {
              _id: guide._id,
              destination:
                guide.destination,
              city: guide.city,
              state: guide.state,
              title: guide.title,
              subtitle:
                guide.subtitle,
              coverImage:
                guide.coverImage,
              estimatedDurationHours:
                guide.estimatedDurationHours,
            },
      });
    } catch (error) {
      console.error(
        "Get destination guide error:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          "Failed to fetch destination guide",
      });
    }
  };

// =====================================================
// GET MY AVAILABLE GUIDES
// =====================================================

export const getMyGuides =
  async (req, res) => {
    try {
      const bookings =
        await Booking.find({
          travelerId: req.user.id,

          status: "confirmed",

          paymentStatus: "paid",
        }).populate({
          path: "homestayId",
          select:
            "name location",
        });

      const destinations =
        new Map();

      for (
        const booking of bookings
      ) {
        const homestay =
          booking.homestayId;

        if (!homestay) {
          continue;
        }

        const city =
          homestay.location?.city;

        const state =
          homestay.location?.state;

        if (!city) {
          continue;
        }

        const key =
          `${normalizeText(city)}-${normalizeText(state)}`;

        destinations.set(
          key,
          {
            city,
            state,
          }
        );
      }

      const destinationList =
        Array.from(
          destinations.values()
        );

      const guides = [];

      for (
        const destination of destinationList
      ) {
        const guide =
          await Guide.findOne({
            city: {
              $regex: `^${destination.city}$`,
              $options: "i",
            },

            state: {
              $regex: `^${destination.state}$`,
              $options: "i",
            },

            isPublished: true,
          }).select(
            "_id destination city state title subtitle coverImage estimatedDurationHours"
          );

        if (guide) {
          guides.push(
            guide
          );
        }
      }

      return res.status(200).json({
        success: true,
        count: guides.length,
        guides,
      });
    } catch (error) {
      console.error(
        "Get my guides error:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          "Failed to fetch your guides",
      });
    }
  };

// =====================================================
// ADMIN - CREATE GUIDE
// =====================================================

export const createGuide =
  async (req, res) => {
    try {
      const {
        destination,
        city,
        state,
        country,
        title,
        subtitle,
        introduction,
        coverImage,
        estimatedDurationHours,
        places,
        isPublished,
      } = req.body;

      if (
        !destination ||
        !city ||
        !state ||
        !title ||
        !introduction
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Destination, city, state, title and introduction are required",
        });
      }

      const existingGuide =
        await Guide.findOne({
          city: {
            $regex: `^${city}$`,
            $options: "i",
          },

          state: {
            $regex: `^${state}$`,
            $options: "i",
          },
        });

      if (existingGuide) {
        return res.status(409).json({
          success: false,
          message:
            "A guide already exists for this destination",
        });
      }

      const guide =
        await Guide.create({
          destination,
          city,
          state,
          country:
            country || "India",
          title,
          subtitle,
          introduction,
          coverImage,
          estimatedDurationHours,
          places:
            places || [],
          isPublished:
            Boolean(
              isPublished
            ),
        });

      return res.status(201).json({
        success: true,
        message:
          "Travel guide created successfully",
        guide,
      });
    } catch (error) {
      console.error(
        "Create guide error:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          "Failed to create guide",
      });
    }
  };

// =====================================================
// ADMIN - UPDATE GUIDE
// =====================================================

export const updateGuide =
  async (req, res) => {
    try {
      const guide =
        await Guide.findById(
          req.params.id
        );

      if (!guide) {
        return res.status(404).json({
          success: false,
          message:
            "Guide not found",
        });
      }

      const allowedFields = [
        "destination",
        "city",
        "state",
        "country",
        "title",
        "subtitle",
        "introduction",
        "coverImage",
        "estimatedDurationHours",
        "places",
        "isPublished",
      ];

      allowedFields.forEach(
        (field) => {
          if (
            req.body[field] !==
            undefined
          ) {
            guide[field] =
              req.body[field];
          }
        }
      );

      await guide.save();

      return res.status(200).json({
        success: true,
        message:
          "Travel guide updated successfully",
        guide,
      });
    } catch (error) {
      console.error(
        "Update guide error:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          "Failed to update guide",
      });
    }
  };

// =====================================================
// ADMIN - DELETE GUIDE
// =====================================================

export const deleteGuide =
  async (req, res) => {
    try {
      const guide =
        await Guide.findByIdAndDelete(
          req.params.id
        );

      if (!guide) {
        return res.status(404).json({
          success: false,
          message:
            "Guide not found",
        });
      }

      return res.status(200).json({
        success: true,
        message:
          "Travel guide deleted successfully",
      });
    } catch (error) {
      console.error(
        "Delete guide error:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          "Failed to delete guide",
      });
    }
  };