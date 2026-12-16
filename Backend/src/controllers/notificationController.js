import Notification from "../models/Notification.js";

// =====================================================
// GET NOTIFICATIONS
// =====================================================

export const getNotifications =
  async (req, res) => {
    try {
      const userId =
        req.user.id;

      const limit =
        Math.min(
          Number(
            req.query.limit
          ) || 20,
          50
        );

      const notifications =
        await Notification.find({
          recipientId:
            userId,
        })
          .sort({
            createdAt: -1,
          })
          .limit(limit);

      const unreadCount =
        await Notification.countDocuments(
          {
            recipientId:
              userId,

            isRead:
              false,
          }
        );

      return res.status(200).json({
        success: true,

        notifications,

        unreadCount,
      });
    } catch (error) {
      console.error(
        "Get notifications error:",
        error
      );

      return res.status(500).json({
        success: false,

        message:
          "Failed to fetch notifications.",
      });
    }
  };

// =====================================================
// MARK ONE AS READ
// =====================================================

export const markNotificationRead =
  async (req, res) => {
    try {
      const {
        notificationId,
      } = req.params;

      const notification =
        await Notification.findOne({
          _id:
            notificationId,

          recipientId:
            req.user.id,
        });

      if (!notification) {
        return res.status(404).json({
          success: false,

          message:
            "Notification not found.",
        });
      }

      notification.isRead =
        true;

      notification.readAt =
        new Date();

      await notification.save();

      return res.status(200).json({
        success: true,

        notification,
      });
    } catch (error) {
      console.error(
        "Mark notification read error:",
        error
      );

      return res.status(500).json({
        success: false,

        message:
          "Failed to update notification.",
      });
    }
  };

// =====================================================
// MARK ALL AS READ
// =====================================================

export const markAllNotificationsRead =
  async (req, res) => {
    try {
      await Notification.updateMany(
        {
          recipientId:
            req.user.id,

          isRead:
            false,
        },

        {
          $set: {
            isRead:
              true,

            readAt:
              new Date(),
          },
        }
      );

      return res.status(200).json({
        success: true,

        message:
          "All notifications marked as read.",
      });
    } catch (error) {
      console.error(
        "Mark all notifications error:",
        error
      );

      return res.status(500).json({
        success: false,

        message:
          "Failed to update notifications.",
      });
    }
  };

// =====================================================
// DELETE NOTIFICATION
// =====================================================

export const deleteNotification =
  async (req, res) => {
    try {
      const {
        notificationId,
      } = req.params;

      const notification =
        await Notification.findOneAndDelete(
          {
            _id:
              notificationId,

            recipientId:
              req.user.id,
          }
        );

      if (!notification) {
        return res.status(404).json({
          success: false,

          message:
            "Notification not found.",
        });
      }

      return res.status(200).json({
        success: true,

        message:
          "Notification deleted successfully.",
      });
    } catch (error) {
      console.error(
        "Delete notification error:",
        error
      );

      return res.status(500).json({
        success: false,

        message:
          "Failed to delete notification.",
      });
    }
  };