import api from "./api.js";

// =====================================================
// GET PREFERENCES
// =====================================================

export const getMyPreferences =
  async () => {
    const response =
      await api.get(
        "/recommendations/preferences"
      );

    return response.data;
  };

// =====================================================
// SAVE PREFERENCES
// =====================================================

export const savePreferences =
  async (
    data
  ) => {
    const response =
      await api.put(
        "/recommendations/preferences",
        data
      );

    return response.data;
  };

// =====================================================
// GENERATE GUIDE
// =====================================================

export const generatePersonalizedGuide =
  async (
    guideId
  ) => {
    const response =
      await api.post(
        "/recommendations/generate",
        {
          guideId,
        }
      );

    return response.data;
  };