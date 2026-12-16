import { useEffect, useState } from "react";
import {
  CalendarDays,
  MapPin,
  Users,
} from "lucide-react";

import {
  getHostBookings,
} from "../services/bookingApi.js";

function HostBookings() {
  const [bookings, setBookings] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings =
    async () => {
      try {
        const response =
          await getHostBookings();

        setBookings(
          response.bookings || []
        );
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

  return (
    <div className="min-h-screen bg-stone-50">

      <div className="mx-auto max-w-6xl px-6 py-12">

        <p className="text-sm font-semibold text-emerald-600">
          HOST DASHBOARD
        </p>

        <h1 className="mt-2 text-3xl font-bold text-gray-900">
          Bookings
        </h1>

        <p className="mt-2 text-gray-500">
          See who is staying at your properties.
        </p>

        {loading ? (
          <div className="mt-10 rounded-3xl bg-white p-12 text-center text-gray-500">
            Loading bookings...
          </div>
        ) : bookings.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-gray-200 bg-white p-12 text-center">

            <CalendarDays
              className="mx-auto text-gray-300"
              size={42}
            />

            <h2 className="mt-5 text-xl font-bold">
              No bookings yet
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Your reservations will appear here.
            </p>

          </div>
        ) : (
          <div className="mt-10 space-y-5">

            {bookings.map(
              (booking) => (
                <HostBookingCard
                  key={booking._id}
                  booking={booking}
                />
              )
            )}

          </div>
        )}

      </div>
    </div>
  );
}

function HostBookingCard({
  booking,
}) {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6">

      <div className="flex flex-col justify-between gap-5 md:flex-row">

        <div>

          <h2 className="text-xl font-bold text-gray-900">
            {booking.homestayId?.name}
          </h2>

          <p className="mt-2 flex items-center gap-1 text-sm text-gray-500">
            <MapPin size={15} />

            {booking.homestayId?.location?.city},{" "}
            {booking.homestayId?.location?.state}
          </p>

        </div>

        <div className="rounded-full bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-700">
          {booking.status}
        </div>

      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">

        <Info
          icon={
            <CalendarDays
              size={18}
            />
          }
          label="Dates"
          value={`${formatDate(
            booking.checkIn
          )} → ${formatDate(
            booking.checkOut
          )}`}
        />

        <Info
          icon={
            <Users size={18} />
          }
          label="Guests"
          value={`${booking.guests}`}
        />

        <Info
          label="Traveler"
          value={
            booking.travelerId
              ?.name ||
            "Traveler"
          }
        />

      </div>

      <div className="mt-5 border-t border-gray-100 pt-5">

        <p className="text-sm text-gray-500">
          Booking ID
        </p>

        <p className="mt-1 font-bold">
          {booking.bookingId}
        </p>

      </div>

    </div>
  );
}

function Info({
  icon,
  label,
  value,
}) {
  return (
    <div className="rounded-xl bg-stone-50 p-4">

      <div className="flex items-center gap-2 text-gray-400">
        {icon}

        <span className="text-xs">
          {label}
        </span>
      </div>

      <p className="mt-2 text-sm font-semibold text-gray-900">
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

export default HostBookings;