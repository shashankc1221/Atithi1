import api from "./api.js";

// Check availability
export const checkAvailability = async (
  params
) => {
  const response =
    await api.get(
      "/bookings/availability",
      {
        params,
      }
    );

  return response.data;
};

// Create booking
export const createBooking = async (
  data
) => {
  const response =
    await api.post(
      "/bookings",
      data
    );

  return response.data;
};

// Traveler bookings
export const getMyBookings =
  async () => {
    const response =
      await api.get(
        "/bookings/my"
      );

    return response.data;
  };

// Host bookings
export const getHostBookings =
  async () => {
    const response =
      await api.get(
        "/bookings/host"
      );

    return response.data;
  };

// Single booking
export const getBookingById =
  async (id) => {
    const response =
      await api.get(
        `/bookings/${id}`
      );

    return response.data;
  };

// Cancel booking
export const cancelBooking =
  async (id, reason) => {
    const response =
      await api.put(
        `/bookings/${id}/cancel`,
        {
          reason,
        }
      );

    return response.data;
  };