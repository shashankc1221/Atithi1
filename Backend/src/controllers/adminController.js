import Homestay from "../models/Homestay.js";

// =====================================================
// GET PENDING HOMESTAYS
// =====================================================

export const getPendingHomestays = async (req, res) => {
  try {
    const homestays = await Homestay.find({
      verificationStatus: "pending",
    })
      .populate("hostId", "name email phone")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: homestays.length,
      homestays,
    });
  } catch (error) {
    console.error("Pending homestays error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch pending homestays",
    });
  }
};

// =====================================================
// VERIFY HOMESTAY
// =====================================================

export const verifyHomestay = async (req, res) => {
  try {
    const homestay = await Homestay.findById(req.params.id);

    if (!homestay) {
      return res.status(404).json({
        success: false,
        message: "Homestay not found",
      });
    }

    homestay.verificationStatus = "verified";
    homestay.isActive = true;
    homestay.rejectionReason = "";

    await homestay.save();

    res.status(200).json({
      success: true,
      message: "Homestay verified successfully",
      homestay,
    });
  } catch (error) {
    console.error("Verify homestay error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to verify homestay",
    });
  }
};

// =====================================================
// REJECT HOMESTAY
// =====================================================

export const rejectHomestay = async (req, res) => {
  try {
    const { reason } = req.body;

    const homestay = await Homestay.findById(req.params.id);

    if (!homestay) {
      return res.status(404).json({
        success: false,
        message: "Homestay not found",
      });
    }

    homestay.verificationStatus = "rejected";
    homestay.isActive = false;
    homestay.rejectionReason =
      reason || "Property did not pass verification";

    await homestay.save();

    res.status(200).json({
      success: true,
      message: "Homestay rejected",
      homestay,
    });
  } catch (error) {
    console.error("Reject homestay error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to reject homestay",
    });
  }
};

// =====================================================
// GET ALL HOMESTAYS
// =====================================================

export const getAllHomestays = async (req, res) => {
  try {
    const homestays = await Homestay.find()
      .populate("hostId", "name email phone")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: homestays.length,
      homestays,
    });
  } catch (error) {
    console.error("All homestays error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch homestays",
    });
  }
};