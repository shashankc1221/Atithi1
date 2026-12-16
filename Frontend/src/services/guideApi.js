import api from "./api.js";

// ==========================================
// Get published guide previews
// ==========================================

export const getPublishedGuides =
  async () => {
    const response =
      await api.get(
        "/guides"
      );

    return response.data;
  };

// ==========================================
// Get my unlocked guides
// ==========================================

export const getMyGuides =
  async () => {
    const response =
      await api.get(
        "/guides/my"
      );

    return response.data;
  };

// ==========================================
// Get guide by ID
// ==========================================

export const getGuideById =
  async (id) => {
    const response =
      await api.get(
        `/guides/${id}`
      );

    return response.data;
  };

// ==========================================
// Get guide by destination
// ==========================================

export const getGuideByDestination =
  async (
    city,
    state
  ) => {
    const response =
      await api.get(
        "/guides/destination",
        {
          params: {
            city,
            state,
          },
        }
      );

    return response.data;
  };

// ==========================================
// ADMIN
// ==========================================

export const createGuide =
  async (data) => {
    const response =
      await api.post(
        "/guides",
        data
      );

    return response.data;
  };

export const updateGuide =
  async (
    id,
    data
  ) => {
    const response =
      await api.put(
        `/guides/${id}`,
        data
      );

    return response.data;
  };

export const deleteGuide =
  async (id) => {
    const response =
      await api.delete(
        `/guides/${id}`
      );

    return response.data;
  };