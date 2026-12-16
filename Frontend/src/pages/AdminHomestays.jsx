import { useEffect, useState } from "react";
import {
  CheckCircle2,
  XCircle,
  ShieldCheck,
  MapPin,
  Users,
  BedDouble,
  Bath,
} from "lucide-react";

import api from "../services/api";

function AdminHomestays() {
  const [homestays, setHomestays] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);

  useEffect(() => {
    loadPendingHomestays();
  }, []);

  const loadPendingHomestays = async () => {
    try {
      const response = await api.get(
        "/admin/homestays/pending"
      );

      setHomestays(response.data.homestays || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const verify = async (id) => {
    try {
      setProcessingId(id);

      await api.put(
        `/admin/homestays/${id}/verify`
      );

      setHomestays((prev) =>
        prev.filter(
          (homestay) =>
            homestay._id !== id
        )
      );
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Failed to verify property"
      );
    } finally {
      setProcessingId(null);
    }
  };

  const reject = async (id) => {
    const reason = window.prompt(
      "Why are you rejecting this property?"
    );

    if (!reason) return;

    try {
      setProcessingId(id);

      await api.put(
        `/admin/homestays/${id}/reject`,
        {
          reason,
        }
      );

      setHomestays((prev) =>
        prev.filter(
          (homestay) =>
            homestay._id !== id
        )
      );
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Failed to reject property"
      );
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50">

      <div className="mx-auto max-w-7xl px-6 py-12">

        <div className="mb-10">

          <p className="text-sm font-semibold text-emerald-600">
            PROPERTY VERIFICATION
          </p>

          <h1 className="mt-2 text-3xl font-bold text-gray-900">
            Review Homestays
          </h1>

          <p className="mt-2 text-gray-500">
            Review properties submitted by hosts before
            they become visible to travelers.
          </p>

        </div>

        {loading ? (
          <div className="rounded-3xl bg-white p-12 text-center text-gray-500">
            Loading properties...
          </div>
        ) : homestays.length === 0 ? (
          <div className="rounded-3xl border border-gray-200 bg-white p-12 text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <ShieldCheck size={28} />
            </div>

            <h2 className="mt-5 text-xl font-bold text-gray-900">
              No pending properties
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              All submitted properties have been reviewed.
            </p>

          </div>
        ) : (
          <div className="space-y-6">

            {homestays.map((homestay) => (
              <VerificationCard
                key={homestay._id}
                homestay={homestay}
                onVerify={verify}
                onReject={reject}
                processing={
                  processingId ===
                  homestay._id
                }
              />
            ))}

          </div>
        )}

      </div>
    </div>
  );
}

function VerificationCard({
  homestay,
  onVerify,
  onReject,
  processing,
}) {
  const image =
    homestay.images?.[0] ||
    "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1000&q=80";

  return (
    <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white">

      <div className="grid lg:grid-cols-3">

        {/* Image */}
        <div className="h-64 lg:h-auto">

          <img
            src={image}
            alt={homestay.name}
            className="h-full w-full object-cover"
          />

        </div>

        {/* Details */}
        <div className="p-7 lg:col-span-2">

          <div className="flex flex-col justify-between gap-4 md:flex-row">

            <div>

              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                Pending Verification
              </span>

              <h2 className="mt-3 text-2xl font-bold text-gray-900">
                {homestay.name}
              </h2>

              <div className="mt-2 flex items-center gap-1 text-sm text-gray-500">
                <MapPin size={16} />
                {homestay.location?.city},{" "}
                {homestay.location?.state}
              </div>

            </div>

            <div className="text-right">

              <p className="text-2xl font-bold text-gray-900">
                ₹{homestay.pricePerNight}
              </p>

              <p className="text-sm text-gray-500">
                per night
              </p>

            </div>

          </div>

          <p className="mt-5 leading-7 text-gray-600">
            {homestay.description}
          </p>

          {/* Property information */}
          <div className="mt-6 grid grid-cols-3 gap-3">

            <Info
              icon={<Users size={17} />}
              value={`${homestay.maxGuests} Guests`}
            />

            <Info
              icon={<BedDouble size={17} />}
              value={`${homestay.bedrooms} Bedrooms`}
            />

            <Info
              icon={<Bath size={17} />}
              value={`${homestay.bathrooms} Bathrooms`}
            />

          </div>

          {/* Amenities */}
          {homestay.amenities?.length > 0 && (
            <div className="mt-6">

              <p className="text-sm font-semibold text-gray-700">
                Amenities
              </p>

              <div className="mt-3 flex flex-wrap gap-2">

                {homestay.amenities.map(
                  (amenity) => (
                    <span
                      key={amenity}
                      className="rounded-full bg-gray-100 px-3 py-1.5 text-xs text-gray-600"
                    >
                      {amenity}
                    </span>
                  )
                )}

              </div>

            </div>
          )}

          {/* Host */}
          <div className="mt-6 rounded-2xl bg-stone-50 p-4">

            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
              Host
            </p>

            <p className="mt-1 font-semibold text-gray-900">
              {homestay.hostId?.name}
            </p>

            <p className="text-sm text-gray-500">
              {homestay.hostId?.email}
            </p>

          </div>

          {/* Actions */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">

            <button
              disabled={processing}
              onClick={() =>
                onVerify(homestay._id)
              }
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
            >
              <CheckCircle2 size={19} />

              {processing
                ? "Processing..."
                : "Verify Property"}
            </button>

            <button
              disabled={processing}
              onClick={() =>
                onReject(homestay._id)
              }
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-5 py-3 font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"
            >
              <XCircle size={19} />
              Reject Property
            </button>

          </div>

        </div>
      </div>
    </div>
  );
}

function Info({ icon, value }) {
  return (
    <div className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-3 py-3 text-sm text-gray-600">
      {icon}
      {value}
    </div>
  );
}

export default AdminHomestays;