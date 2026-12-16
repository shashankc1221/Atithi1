import { useEffect, useState } from "react";
// import {
//   ArrowLeft,
//   Bath,
//   BedDouble,
//   Check,
//   MapPin,
//   ShieldCheck,
//   Users,
// } from "lucide-react";

import {
  ArrowLeft,
  Bath,
  BedDouble,
  Check,
  MapPin,
  ShieldCheck,
  Users,
  Star,
} from "lucide-react";

import { Link, useParams } from "react-router-dom";

import {
  getHomestayById,
} from "../services/homestayApi";

import BookingCard from "../components/BookingCard.jsx";

import HomestayReviews from "../components/HomestayReviews.jsx";

function HomestayDetails() {
  const { id } = useParams();

  const [homestay, setHomestay] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    loadHomestay();
  }, [id]);

  const loadHomestay = async () => {
    try {
      const response =
        await getHomestayById(id);

      setHomestay(
        response.homestay
      );
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to load property"
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-stone-50">
        Loading property...
      </div>
    );
  }

  if (error || !homestay) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-stone-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold">
            Property not found
          </h1>

          <Link
            to="/explore"
            className="mt-5 inline-block text-emerald-600"
          >
            ← Back to Explore
          </Link>
        </div>
      </div>
    );
  }

  const images =
    homestay.images?.length > 0
      ? homestay.images
      : [
          "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80",
        ];

  return (
    <div className="min-h-screen bg-stone-50">

      <div className="mx-auto max-w-7xl px-6 py-8">

        <Link
          to="/explore"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-emerald-600"
        >
          <ArrowLeft size={17} />
          Back to Explore
        </Link>

        {/* Images */}
        <div className="grid h-[450px] gap-3 overflow-hidden rounded-3xl md:grid-cols-2">

          <img
            src={images[0]}
            alt={homestay.name}
            className="h-full w-full object-cover"
          />

          <div className="hidden grid-cols-2 gap-3 md:grid">

            {images
              .slice(1, 5)
              .map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`${homestay.name} ${index + 2}`}
                  className="h-full w-full object-cover"
                />
              ))}

          </div>

        </div>

        {/* Main */}
        <div className="mt-8 grid gap-10 lg:grid-cols-3">

          {/* Details */}
          <div className="lg:col-span-2">

            <div className="flex flex-wrap items-center gap-3">

              <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                <ShieldCheck size={14} />
                Physically Verified
              </span>

            </div>

            <h1 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
              {homestay.name}
            </h1>

            <div className="mt-2 flex items-center gap-2">

  <div className="flex items-center gap-1">

    <Star
      size={16}
      fill="currentColor"
      className="text-yellow-500"
    />

    <span className="font-semibold">
      {homestay.averageRating
        ? homestay.averageRating.toFixed(1)
        : "New"}
    </span>

  </div>

  <span className="text-sm text-gray-500">
    ({homestay.reviewCount || 0} reviews)
  </span>

</div>

            <div className="mt-3 flex items-center gap-2 text-gray-500">
              <MapPin size={18} />

              {homestay.location.city},{" "}
              {homestay.location.state}
            </div>

            <p className="mt-7 text-lg leading-8 text-gray-600">
              {homestay.description}
            </p>

            {/* Property Stats */}
            <div className="mt-8 grid grid-cols-3 gap-3">

              <PropertyStat
                icon={<Users size={19} />}
                value={`${homestay.maxGuests} Guests`}
              />

              <PropertyStat
                icon={<BedDouble size={19} />}
                value={`${homestay.bedrooms} Bedrooms`}
              />

              <PropertyStat
                icon={<Bath size={19} />}
                value={`${homestay.bathrooms} Bathrooms`}
              />

            </div>

            {/* Amenities */}
            <div className="mt-10">

              <h2 className="text-xl font-bold text-gray-900">
                What this place offers
              </h2>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">

                {homestay.amenities?.map(
                  (amenity) => (
                    <div
                      key={amenity}
                      className="flex items-center gap-3 text-sm text-gray-600"
                    >
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                        <Check size={15} />
                      </div>

                      {amenity}
                    </div>
                  )
                )}

              </div>

            </div>

            {/* Address */}
            <div className="mt-10">

              <h2 className="text-xl font-bold text-gray-900">
                Location
              </h2>

              <p className="mt-3 text-gray-600">
                {homestay.location.address}
              </p>

            </div>

          </div>

         {/* Booking Card */}
<div>
  <div className="sticky top-6 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
    <BookingCard homestay={homestay} />
  </div>
</div>

        </div>

 {/* Reviews */}
        <HomestayReviews
          homestayId={homestay._id}
        />

      </div>

    </div>
  );
}

function PropertyStat({
  icon,
  value,
}) {
  return (
    <div className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-4 text-sm font-medium text-gray-600">
      {icon}
      {value}
    </div>
  );
}

export default HomestayDetails;