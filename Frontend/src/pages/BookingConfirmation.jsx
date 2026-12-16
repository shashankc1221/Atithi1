import { useEffect, useState } from "react";
import {
  CheckCircle2,
  MapPin,
  CalendarDays,
  Users,
  ArrowRight,
} from "lucide-react";
import {
  Link,
  useParams,
  useNavigate,
} from "react-router-dom";

import {
  getBookingById,
} from "../services/bookingApi.js";

import PaymentButton from "../components/PaymentButton.jsx";

function BookingConfirmation() {
  const { id } =
    useParams();

    const navigate = useNavigate();

  const [booking, setBooking] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    loadBooking();
  }, [id]);

  const loadBooking = async () => {
    try {
      const response =
        await getBookingById(id);

      setBooking(
        response.booking
      );
    }  catch (error) {
  console.log("Booking Error:", error);
  console.log("Response:", error.response);
  console.log("Data:", error.response?.data);

  setError(
    error.response?.data?.message ||
    "Unable to load booking"
  );
} finally {
      setLoading(false);
    }
  };

  const handlePaymentSuccess = (updatedBooking) => {
  setBooking(updatedBooking);

  /*
   * Give the UI a moment to show success,
   * then remain on the booking page.
   */
};

const handlePaymentError = (message) => {
  setError(
    message || "Payment failed. Please try again."
  );
};

const handleOpenGuide =
  () => {
    const city =
      booking.homestayId
        ?.location?.city;

    const state =
      booking.homestayId
        ?.location?.state;

    if (!city) {
      navigate(
        "/travel-guides"
      );

      return;
    }

    navigate(
      `/travel-guides?city=${encodeURIComponent(
        city
      )}&state=${encodeURIComponent(
        state || ""
      )}`
    );
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-stone-50">
        Loading booking...
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-stone-50">

        <div className="text-center">

          <h1 className="text-2xl font-bold text-gray-900">
            Booking not found
          </h1>

          <Link
            to="/dashboard"
            className="mt-5 inline-block text-emerald-600"
          >
            Go to Dashboard
          </Link>

        </div>

      </div>
    );
  }

  const homestay =
    booking.homestayId;

  return (
    <div className="min-h-screen bg-stone-50 px-6 py-12">

      <div className="mx-auto max-w-3xl">

        {/* Success */}
        <div className="text-center">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <CheckCircle2 size={34} />
          </div>

          <h1 className="mt-6 text-3xl font-bold text-gray-900">
            Booking Created
          </h1>

          <p className="mt-2 text-gray-500">
            Your booking has been successfully created.
          </p>

          {booking.status === "confirmed" ? (
  <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
    <CheckCircle2 size={16} />
    Booking Confirmed
  </div>
) : (
  <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-700">
    Payment Pending
  </div>
)}

        </div>

        {/* Card */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">

          <div className="flex flex-col gap-5 border-b border-gray-100 p-6 sm:flex-row">

            <img
              src={
                homestay?.images?.[0] ||
                "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=600&q=80"
              }
              alt={
                homestay?.name
              }
              className="h-40 w-full rounded-2xl object-cover sm:w-48"
            />

            <div>

              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-600">
                Booking Reference
              </p>

              <p className="mt-1 font-bold text-gray-900">
  {booking.bookingId}
</p>

<span
  className={
    booking.status === "confirmed"
      ? "mt-3 inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700"
      : "mt-3 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700"
  }
>
  {booking.status === "confirmed"
    ? "Confirmed"
    : "Payment Pending"}
</span>

<h2 className="mt-5 text-xl font-bold text-gray-900">
  {homestay?.name}
</h2>

              <p className="mt-2 flex items-center gap-1 text-sm text-gray-500">
                <MapPin size={15} />
                {homestay?.location?.city},{" "}
                {homestay?.location?.state}
              </p>

            </div>

          </div>

          {/* Details */}
          <div className="grid gap-5 p-6 sm:grid-cols-3">

            <Detail
              icon={
                <CalendarDays
                  size={19}
                />
              }
              title="Check-in"
              value={formatDate(
                booking.checkIn
              )}
            />

            <Detail
              icon={
                <CalendarDays
                  size={19}
                />
              }
              title="Check-out"
              value={formatDate(
                booking.checkOut
              )}
            />

            <Detail
              icon={
                <Users size={19} />
              }
              title="Guests"
              value={`${booking.guests} ${
                booking.guests === 1
                  ? "Guest"
                  : "Guests"
              }`}
            />

          </div>

          {/* Price */}
          <div className="border-t border-gray-100 p-6">

            <h3 className="font-bold text-gray-900">
              Price Summary
            </h3>

            <div className="mt-5 space-y-3 text-sm">

              <div className="flex justify-between">
                <span className="text-gray-500">
                  ₹
                  {booking.pricePerNight} ×{" "}
                  {booking.nights} nights
                </span>

                <span className="font-medium">
                  ₹
                  {booking.subtotal}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">
                  Atithi platform fee
                </span>

                <span className="font-medium">
                  ₹
                  {booking.platformFee}
                </span>
              </div>

              <div className="border-t border-gray-100 pt-4">

                <div className="flex justify-between">

                  <span className="font-bold">
                    Total
                  </span>

                  <span className="text-xl font-bold">
                    ₹
                    {booking.totalAmount}
                  </span>

                </div>

              </div>

            </div>

          </div>

          {/* Payment Notice */}
          {booking.paymentStatus ===
"paid" ? (
  <div className="border-t border-gray-100 bg-emerald-50 p-6">

    <div className="flex items-start gap-3">

      <CheckCircle2
        className="mt-0.5 text-emerald-600"
        size={22}
      />

      <div>

        <p className="font-semibold text-emerald-900">
          Payment successful
        </p>

        <p className="mt-1 text-sm text-emerald-800">
          Your Atithi booking is confirmed.
        </p>

      </div>

    </div>

  </div>
) : (
  <div className="border-t border-gray-100 bg-amber-50 p-6">

    <p className="font-semibold text-amber-900">
      Complete your payment
    </p>

    <p className="mt-1 text-sm text-amber-800">
      Your stay is reserved temporarily. Complete payment to confirm your booking.
    </p>

    <div className="mt-5">

      <PaymentButton
        booking={booking}
        onSuccess={
          handlePaymentSuccess
        }
        onError={
          handlePaymentError
        }
      />

    </div>

  </div>
)}

{booking.status === "confirmed" &&
 booking.paymentStatus === "paid" && (
  <div className="border-t border-gray-100 p-6">
    <button
      onClick={handleOpenGuide}
      className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 font-semibold text-white hover:bg-emerald-700"
    >
      Explore Your Guide
      <ArrowRight size={18} />
    </button>
  </div>
)}

{/* {booking.status === "confirmed" &&
 booking.paymentStatus === "paid" && (
  <div className="border-t border-gray-100 p-6">
    <button
      onClick={() => navigate(`/travel-guide/${booking.destination}`)}
      className="w-full rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700"
    >
      Explore Your Travel Guide
    </button>
  </div>
)} */}

        </div>

        {/* Actions */}
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">

          <Link
            to="/dashboard"
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 font-semibold text-white hover:bg-emerald-700"
          >
            View My Trips
            <ArrowRight size={18} />
          </Link>

          <Link
            to="/explore"
            className="flex flex-1 items-center justify-center rounded-xl border border-gray-200 bg-white px-6 py-3.5 font-semibold text-gray-700 hover:bg-gray-50"
          >
            Explore More Stays
          </Link>

        </div>

      </div>
    </div>
  );
}

function Detail({
  icon,
  title,
  value,
}) {
  return (
    <div className="rounded-2xl bg-stone-50 p-4">

      <div className="flex items-center gap-2 text-emerald-600">
        {icon}

        <span className="text-xs font-semibold uppercase tracking-wide">
          {title}
        </span>
      </div>

      <p className="mt-2 font-semibold text-gray-900">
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

export default BookingConfirmation;