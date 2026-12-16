import Homestay from "../models/Homestay.js";

// =====================================================
// CREATE HOMESTAY
// =====================================================

export const createHomestay = async (req, res) => {
  try {
    const {
      name,
      description,
      location,
      pricePerNight,
      maxGuests,
      bedrooms,
      bathrooms,
      amenities,
      images,
    } = req.body;

    if (
      !name ||
      !description ||
      !location?.city ||
      !location?.state ||
      !location?.address ||
      !pricePerNight ||
      !maxGuests ||
      !bedrooms ||
      !bathrooms
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields",
      });
    }

    const homestay = await Homestay.create({
      hostId: req.user.id,

      name,
      description,

      location: {
        city: location.city,
        state: location.state,
        address: location.address,
        latitude: location.latitude,
        longitude: location.longitude,
      },

      pricePerNight,
      maxGuests,
      bedrooms,
      bathrooms,

      amenities: amenities || [],
      images: images || [],

      verificationStatus: "pending",
      isActive: false,
    });

    res.status(201).json({
      success: true,
      message: "Homestay submitted for verification",
      homestay,
    });
  } catch (error) {
    console.error("Create homestay error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create homestay",
    });
  }
};

// =====================================================
// GET HOST HOMESTAYS
// =====================================================

export const getMyHomestays = async (req, res) => {
  try {
    const homestays = await Homestay.find({
      hostId: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: homestays.length,
      homestays,
    });
  } catch (error) {
    console.error("Get host homestays error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch homestays",
    });
  }
};

// =====================================================
// GET SINGLE HOMESTAY
// =====================================================

export const getHomestayById = async (req, res) => {
  try {
    const homestay = await Homestay.findById(req.params.id).populate(
      "hostId",
      "name email"
    );

    if (!homestay) {
      return res.status(404).json({
        success: false,
        message: "Homestay not found",
      });
    }

    res.status(200).json({
      success: true,
      homestay,
    });
  } catch (error) {
    console.error("Get homestay error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch homestay",
    });
  }
};

// =====================================================
// GET VERIFIED HOMESTAYS
// =====================================================

export const getVerifiedHomestays = async (req, res) => {
  try {
    const { city, minPrice, maxPrice, guests } = req.query;

    const filter = {
      verificationStatus: "verified",
      isActive: true,
    };

    if (city) {
      filter["location.city"] = {
        $regex: city,
        $options: "i",
      };
    }

    if (minPrice) {
      filter.pricePerNight = {
        ...filter.pricePerNight,
        $gte: Number(minPrice),
      };
    }

    if (maxPrice) {
      filter.pricePerNight = {
        ...filter.pricePerNight,
        $lte: Number(maxPrice),
      };
    }

    if (guests) {
      filter.maxGuests = {
        $gte: Number(guests),
      };
    }

    const homestays = await Homestay.find(filter)
      .populate("hostId", "name")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: homestays.length,
      homestays,
    });
  } catch (error) {
    console.error("Get verified homestays error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch homestays",
    });
  }
};

// =====================================================
// UPDATE HOMESTAY
// =====================================================

export const updateHomestay = async (req, res) => {
  try {
    const homestay = await Homestay.findOne({
      _id: req.params.id,
      hostId: req.user.id,
    });

    if (!homestay) {
      return res.status(404).json({
        success: false,
        message: "Homestay not found or access denied",
      });
    }

    const updates = {
      ...req.body,
      verificationStatus: "pending",
      isActive: false,
    };

    const updatedHomestay = await Homestay.findByIdAndUpdate(
      req.params.id,
      updates,
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      success: true,
      message: "Homestay updated and sent for re-verification",
      homestay: updatedHomestay,
    });
  } catch (error) {
    console.error("Update homestay error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update homestay",
    });
  }
};

// =====================================================
// DELETE HOMESTAY
// =====================================================

export const deleteHomestay = async (req, res) => {
  try {
    const homestay = await Homestay.findOneAndDelete({
      _id: req.params.id,
      hostId: req.user.id,
    });

    if (!homestay) {
      return res.status(404).json({
        success: false,
        message: "Homestay not found or access denied",
      });
    }

    res.status(200).json({
      success: true,
      message: "Homestay deleted successfully",
    });
  } catch (error) {
    console.error("Delete homestay error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to delete homestay",
    });
  }
};