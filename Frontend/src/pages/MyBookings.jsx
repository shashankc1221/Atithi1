import { useEffect, useState } from "react";
import {
  CalendarDays,
  MapPin,
  XCircle,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";

import {
  getMyBookings,
  cancelBooking,
} from "../services/bookingApi.js";

function MyBookings() {
  const [bookings, setBookings] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [cancellingId, setCancellingId] =
    useState(null);

  const [error, setError] =
    useState("");

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      const response =
        await getMyBookings();

      setBookings(
        response.bookings || []
      );
    } catch (error) {
      setError(
        error.response?.data
          ?.message ||
          "Failed to load bookings"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCancel =
    async (id) => {
      const confirmed =
        window.confirm(
          "Are you sure you want to cancel this booking?"
        );

      if (!confirmed) {
        return;
      }

      try {
        setCancellingId(id);

        await cancelBooking(
          id,
          "Cancelled by traveler"
        );

        await loadBookings();
      } catch (error) {
        setError(
          error.response?.data
            ?.message ||
            "Failed to cancel booking"
        );
      } finally {
        setCancellingId(null);
      }
    };

  return (
    <div className="min-h-screen bg-stone-50">

      <div className="mx-auto max-w-6xl px-6 py-12">

        <div className="mb-10">

          <p className="text-sm font-semibold text-emerald-600">
            TRAVELER DASHBOARD
          </p>

          <h1 className="mt-2 text-3xl font-bold text-gray-900">
            My Trips
          </h1>

          <p className="mt-2 text-gray-500">
            Manage your Atithi bookings and upcoming stays.
          </p>

        </div>

        {error && (
          <div className="mb-6 rounded-xl bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <div className="rounded-3xl bg-white p-12 text-center text-gray-500">
            Loading your trips...
          </div>
        ) : bookings.length === 0 ? (
          <EmptyBookings />
        ) : (
          <div className="space-y-6">

            {bookings.map(
              (booking) => (
                <BookingCard
                  key={booking._id}
                  booking={booking}
                  onCancel={
                    handleCancel
                  }
                  cancelling={
                    cancellingId ===
                    booking._id
                  }
                />
              )
            )}

          </div>
        )}

      </div>
    </div>
  );
}

function BookingCard({
  booking,
  onCancel,
  cancelling,
}) {
  const homestay =
    booking.homestayId;

  const image =
    homestay?.images?.[0] ||
    "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=600&q=80";

  return (
    <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white">

      <div className="flex flex-col md:flex-row">

        <img
          src={image}
          alt={homestay?.name}
          className="h-56 w-full object-cover md:h-auto md:w-64"
        />

        <div className="flex-1 p-6">

          <div className="flex flex-col justify-between gap-4 sm:flex-row">

            <div>

              <div className="flex flex-wrap items-center gap-3">

                <h2 className="text-xl font-bold text-gray-900">
  {homestay?.name}
</h2>

<StatusBadge
  status={booking.status}
  paymentStatus={booking.paymentStatus}
/>

              </div>

              <p className="mt-2 flex items-center gap-1 text-sm text-gray-500">
                <MapPin size={15} />

                {homestay?.location?.city},{" "}
                {homestay?.location?.state}
              </p>

            </div>

            <div className="text-left sm:text-right">

              <p className="text-xs text-gray-400">
                Booking ID
              </p>

              <p className="mt-1 text-sm font-bold text-gray-900">
                {booking.bookingId}
              </p>

            </div>

          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">

            <Info
              icon={
                <CalendarDays
                  size={17}
                />
              }
              label="Check-in"
              value={formatDate(
                booking.checkIn
              )}
            />

            <Info
              icon={
                <CalendarDays
                  size={17}
                />
              }
              label="Check-out"
              value={formatDate(
                booking.checkOut
              )}
            />

            <Info
              icon={
                <Clock size={17} />
              }
              label="Duration"
              value={`${booking.nights} ${
                booking.nights === 1
                  ? "night"
                  : "nights"
              }`}
            />

          </div>

          <div className="mt-6 flex flex-col justify-between gap-4 border-t border-gray-100 pt-5 sm:flex-row sm:items-center">

            <div>

              <p className="text-sm text-gray-500">
                Total
              </p>

              <p className="text-xl font-bold text-gray-900">
                ₹
                {booking.totalAmount}
              </p>

            </div>

            <div className="flex gap-3">

            {booking.status === "confirmed" &&
  booking.paymentStatus === "paid" && (
    <Link
      to="/travel-guides"
      className="rounded-xl bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-700 hover:bg-emerald-100"
    >
      Travel Guide
    </Link>
  )}

              <Link
                to={`/booking/${booking._id}`}
                className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                View Details
              </Link>

              {booking.status !==
                "cancelled" &&
                booking.status !==
                  "completed" && (
                  <button
                    disabled={cancelling}
                    onClick={() =>
                      onCancel(
                        booking._id
                      )
                    }
                    className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"
                  >
                    <XCircle
                      size={16}
                    />

                    {cancelling
                      ? "Cancelling..."
                      : "Cancel"}
                  </button>
                )}

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

function StatusBadge({
  status,
  paymentStatus,
}) {
  if (
    status === "confirmed" &&
    paymentStatus === "paid"
  ) {
    return (
      <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
        <CheckCircle2 size={13} />
        Confirmed
      </span>
    );
  }

  if (
    status === "cancelled"
  ) {
    return (
      <span className="flex items-center gap-1 rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700">
        <XCircle size={13} />
        Cancelled
      </span>
    );
  }

  return (
    <span className="flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
      <Clock size={13} />
      Payment Pending
    </span>
  );
}

function Info({
  icon,
  label,
  value,
}) {
  return (
    <div className="rounded-xl bg-stone-50 p-3">

      <div className="flex items-center gap-2 text-gray-400">
        {icon}

        <span className="text-xs">
          {label}
        </span>
      </div>

      <p className="mt-1 text-sm font-semibold text-gray-900">
        {value}
      </p>

    </div>
  );
}

function formatDate(date) {
  return new Date(
    date
  ).toLocaleDateString(
    "en-IN",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    }
  );
}

function EmptyBookings() {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-12 text-center">

      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
        <CalendarDays size={28} />
      </div>

      <h2 className="mt-5 text-xl font-bold text-gray-900">
        No trips yet
      </h2>

      <p className="mt-2 text-sm text-gray-500">
        Find a verified homestay and start planning your next trip.
      </p>

      <Link
        to="/explore"
        className="mt-6 inline-block rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700"
      >
        Explore Stays
      </Link>

    </div>
  );
}

export default MyBookings;