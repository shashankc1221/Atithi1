// import {
//   useEffect,
//   useState,
// } from "react";

import { 
  useEffect, 
  useState, 
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import {
  Bell,
} from "lucide-react";

import {
  getNotifications,
  markNotificationRead,
  markAllNotificationsRead,
} from "../services/notificationApi.js";

function NotificationBell() { 

  const navigate =
    useNavigate();

  const [ 
    notifications, 
    setNotifications,
  ] = useState([]);

  const [
    unreadCount,
    setUnreadCount,
  ] = useState(0);

  const [
    open,
    setOpen,
  ] = useState(false);

  const [
    loading,
    setLoading,
  ] = useState(false);

  const loadNotifications =
    async () => {
      try {
        const response =
          await getNotifications();

        setNotifications(
          response.notifications ||
            []
        );

        setUnreadCount(
          response.unreadCount ||
            0
        );
      } catch (error) {
        console.error(
          "Notification loading error:",
          error
        );
      }
    };

  useEffect(() => {
    loadNotifications();
  }, []);

  const handleMarkRead =
  async (
    notification
  ) => {

    try {

      if (!notification.isRead) {

        await markNotificationRead(
          notification._id
        );

        setNotifications(
          (current) =>
            current.map(
              (item) =>
                item._id ===
                notification._id
                  ? {
                      ...item,
                      isRead: true,
                    }
                  : item
            )
        );

        setUnreadCount(
          (current) =>
            Math.max(
              current - 1,
              0
            )
        );
      }

      if (notification.actionUrl) {
        navigate(
          notification.actionUrl
        );

        setOpen(false);
      }

    } catch (error) {
      console.error(error);
    }
  };
  const handleMarkAllRead =
    async () => {
      try {
        setLoading(true);

        await markAllNotificationsRead();

        setNotifications(
          (current) =>
            current.map(
              (notification) => ({
                ...notification,
                isRead:
                  true,
              })
            )
        );

        setUnreadCount(0);
      } catch (error) {
        console.error(
          error
        );
      } finally {
        setLoading(false);
      }
    };

  return (
    <div className="relative">

      <button
        onClick={() =>
          setOpen(
            (current) =>
              !current
          )
        }
        className="relative flex h-10 w-10 items-center justify-center rounded-xl text-gray-600 hover:bg-gray-100"
        aria-label="Notifications"
      >
        <Bell
          size={19}
        />

        {unreadCount >
          0 && (
          <span className="absolute right-1 top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
            {unreadCount >
            99
              ? "99+"
              : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 z-50 mt-2 w-[360px] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">

          <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">

            <div>
              <h3 className="font-bold text-gray-900">
                Notifications
              </h3>

              <p className="text-xs text-gray-500">
                {unreadCount} unread
              </p>
            </div>

            {unreadCount >
              0 && (
              <button
                onClick={
                  handleMarkAllRead
                }
                disabled={
                  loading
                }
                className="text-xs font-semibold text-emerald-600 hover:text-emerald-700"
              >
                Mark all read
              </button>
            )}

          </div>

          <div className="max-h-[420px] overflow-y-auto">

            {!notifications.length && (
              <div className="px-5 py-10 text-center">

                <Bell
                  size={24}
                  className="mx-auto text-gray-300"
                />

                <p className="mt-3 text-sm text-gray-500">
                  You're all caught up.
                </p>

              </div>
            )}

            {notifications.map(
              (
                notification
              ) => (
                <button
                  key={
                    notification._id
                  }
                  onClick={() =>
                    handleMarkRead(
                      notification
                    )
                  }
                  className={`w-full border-b border-gray-100 px-4 py-4 text-left transition hover:bg-gray-50 ${
                    notification.isRead
                      ? "bg-white"
                      : "bg-emerald-50/50"
                  }`}
                >

                  <div className="flex gap-3">

                    <div
                      className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${
                        notification.isRead
                          ? "bg-gray-200"
                          : "bg-emerald-500"
                      }`}
                    />

                    <div className="min-w-0">

                      <p className="text-sm font-semibold text-gray-900">
                        {
                          notification.title
                        }
                      </p>

                      <p className="mt-1 text-xs leading-5 text-gray-500">
                        {
                          notification.message
                        }
                      </p>

                      <p className="mt-2 text-[10px] text-gray-400">
                        {new Date(
                          notification.createdAt
                        ).toLocaleString()}
                      </p>

                    </div>

                  </div>

                </button>
              )
            )}

          </div>

        </div>
      )}

    </div>
  );
}

export default NotificationBell;