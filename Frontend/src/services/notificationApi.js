import api from "./api.js";

// =====================================================
// GET NOTIFICATIONS
// =====================================================

export const getNotifications =
  async () => {
    const response =
      await api.get(
        "/notifications"
      );

    return response.data;
  };

// =====================================================
// MARK ONE READ
// =====================================================

export const markNotificationRead =
  async (
    notificationId
  ) => {
    const response =
      await api.put(
        `/notifications/${notificationId}/read`
      );

    return response.data;
  };

// =====================================================
// MARK ALL READ
// =====================================================

export const markAllNotificationsRead =
  async () => {
    const response =
      await api.put(
        "/notifications/read-all"
      );

    return response.data;
  };

// =====================================================
// DELETE
// =====================================================

export const deleteNotification =
  async (
    notificationId
  ) => {
    const response =
      await api.delete(
        `/notifications/${notificationId}`
      );

    return response.data;
  };