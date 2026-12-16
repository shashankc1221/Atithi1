import { useState } from "react";
import {
  CalendarDays,
  Loader2,
  Users,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import {
  checkAvailability,
  createBooking,
} from "../services/bookingApi.js";

import { useAuth } from "../context/AuthContext.jsx";

function BookingCard({
  homestay,
}) {
  const navigate =
    useNavigate();

  const {
    isAuthenticated,
    user,
  } = useAuth();

  const [checkIn, setCheckIn] =
    useState("");

  const [checkOut, setCheckOut] =
    useState("");

  const [guests, setGuests] =
    useState(1);

  const [summary, setSummary] =
    useState(null);

  const [loading, setLoading] =
    useState(false);

  const [bookingLoading, setBookingLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const today =
    new Date()
      .toISOString()
      .split("T")[0];

  const handleCheckAvailability =
    async () => {
      setError("");
      setSummary(null);

      if (
        !checkIn ||
        !checkOut
      ) {
        setError(
          "Please select check-in and check-out dates."
        );
        return;
      }

      if (
        new Date(checkOut) <=
        new Date(checkIn)
      ) {
        setError(
          "Check-out must be after check-in."
        );
        return;
      }

      if (
        Number(guests) >
        homestay.maxGuests
      ) {
        setError(
          `This property allows maximum ${homestay.maxGuests} guests.`
        );
        return;
      }

      setLoading(true);

      try {
        const response =
          await checkAvailability({
            homestayId:
              homestay._id,

            checkIn,
            checkOut,

            guests,
          });

        if (
          !response.available
        ) {
          setError(
            response.message ||
              "These dates are unavailable."
          );

          return;
        }

        setSummary(
          response.bookingSummary
        );
      } catch (error) {
        setError(
          error.response?.data
            ?.message ||
            "Unable to check availability."
        );
      } finally {
        setLoading(false);
      }
    };

  const handleBooking =
    async () => {
      setError("");

      if (
        !isAuthenticated
      ) {
        navigate(
          `/login?redirect=/homestays/${homestay._id}`
        );

        return;
      }

      if (
        user?.role !==
        "traveler"
      ) {
        setError(
          "Only travelers can make bookings."
        );

        return;
      }

      setBookingLoading(true);

      try {
        const response =
          await createBooking({
            homestayId:
              homestay._id,

            checkIn,
            checkOut,

            guests:
              Number(guests),
          });

        navigate(
          `/booking/${response.booking._id}`
        );
      } catch (error) {
        setError(
          error.response?.data
            ?.message ||
            "Booking failed. Please try again."
        );

        setSummary(null);
      } finally {
        setBookingLoading(false);
      }
    };

  return (
    <div className="sticky top-6 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">

      <div className="flex items-end justify-between">

        <div>
          <span className="text-3xl font-bold text-gray-900">
            ₹
            {homestay.pricePerNight}
          </span>

          <span className="text-sm text-gray-500">
            {" "}
            / night
          </span>
        </div>

      </div>

      <div className="mt-6 space-y-4">

        {/* Check-in */}
        <div>

          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Check-in
          </label>

          <div className="relative">

            <CalendarDays
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="date"
              min={today}
              value={checkIn}
              onChange={(e) => {
                setCheckIn(
                  e.target.value
                );
                setSummary(null);
              }}
              className="w-full rounded-xl border border-gray-200 py-3.5 pl-11 pr-4 text-sm outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
            />

          </div>

        </div>

        {/* Checkout */}
        <div>

          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Check-out
          </label>

          <div className="relative">

            <CalendarDays
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="date"
              min={
                checkIn || today
              }
              value={checkOut}
              onChange={(e) => {
                setCheckOut(
                  e.target.value
                );
                setSummary(null);
              }}
              className="w-full rounded-xl border border-gray-200 py-3.5 pl-11 pr-4 text-sm outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
            />

          </div>

        </div>

        {/* Guests */}
        <div>

          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Guests
          </label>

          <div className="relative">

            <Users
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <select
              value={guests}
              onChange={(e) => {
                setGuests(
                  Number(
                    e.target.value
                  )
                );

                setSummary(null);
              }}
              className="w-full appearance-none rounded-xl border border-gray-200 bg-white py-3.5 pl-11 pr-4 text-sm outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
            >
              {Array.from(
                {
                  length:
                    homestay.maxGuests,
                },
                (_, index) => (
                  <option
                    key={index + 1}
                    value={
                      index + 1
                    }
                  >
                    {index + 1}{" "}
                    {index === 0
                      ? "Guest"
                      : "Guests"}
                  </option>
                )
              )}
            </select>

          </div>

        </div>

      </div>

      {/* Error */}
      {error && (
        <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Summary */}
      {summary && (
        <div className="mt-5 rounded-2xl bg-stone-50 p-4">

          <div className="flex justify-between text-sm">
            <span className="text-gray-500">
              ₹
              {summary.pricePerNight} ×{" "}
              {summary.nights} nights
            </span>

            <span className="font-medium text-gray-900">
              ₹
              {summary.subtotal}
            </span>
          </div>

          <div className="mt-3 flex justify-between text-sm">
            <span className="text-gray-500">
              Atithi platform fee
            </span>

            <span className="font-medium text-gray-900">
              ₹
              {summary.platformFee}
            </span>
          </div>

          <div className="my-4 border-t border-gray-200" />

          <div className="flex justify-between">

            <span className="font-bold text-gray-900">
              Total
            </span>

            <span className="text-xl font-bold text-gray-900">
              ₹
              {summary.totalAmount}
            </span>

          </div>

        </div>
      )}

      {/* Button */}
      {!summary ? (
        <button
          onClick={
            handleCheckAvailability
          }
          disabled={loading}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3.5 font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
        >
          {loading && (
            <Loader2
              size={18}
              className="animate-spin"
            />
          )}

          {loading
            ? "Checking..."
            : "Check Availability"}
        </button>
      ) : (
        <button
          onClick={
            handleBooking
          }
          disabled={
            bookingLoading
          }
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3.5 font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
        >
          {bookingLoading && (
            <Loader2
              size={18}
              className="animate-spin"
            />
          )}

          {bookingLoading
            ? "Creating Booking..."
            : "Continue to Booking"}
        </button>
      )}

      <p className="mt-3 text-center text-xs text-gray-400">
        You will review the booking before payment.
      </p>

    </div>
  );
}

export default BookingCard;