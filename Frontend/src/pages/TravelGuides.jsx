import {
  useEffect,
  useState,
} from "react";

import {
  BookOpen,
  Clock,
  MapPin,
  ArrowRight,
} from "lucide-react";

import {
  Link,
} from "react-router-dom";

import {
  getMyGuides,
} from "../services/guideApi.js";

function TravelGuides() {
  const [guides, setGuides] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    loadGuides();
  }, []);

  const loadGuides =
    async () => {
      try {
        const response =
          await getMyGuides();

        setGuides(
          response.guides || []
        );
      } catch (error) {
        setError(
          error.response?.data
            ?.message ||
            "Failed to load travel guides"
        );
      } finally {
        setLoading(false);
      }
    };

  return (
    <div className="min-h-screen bg-stone-50">

      <div className="mx-auto max-w-6xl px-6 py-12">

        {/* Header */}

        <div className="max-w-2xl">

          <div className="flex items-center gap-2 text-sm font-semibold text-emerald-600">
            <BookOpen size={18} />

            ATITHI TRAVEL GUIDE
          </div>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-gray-900">
            Your local journey starts here.
          </h1>

          <p className="mt-4 text-gray-500">
            Your confirmed Atithi stays unlock curated local experiences — places to see, food to try, things to do, and what to explore next.
          </p>

        </div>

        {/* Error */}

        {error && (
          <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Loading */}

        {loading ? (
          <div className="mt-10 rounded-3xl bg-white p-12 text-center text-gray-500">
            Loading your travel guides...
          </div>
        ) : guides.length === 0 ? (
          <EmptyGuideState />
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2">

            {guides.map(
              (guide) => (
                <GuideCard
                  key={guide._id}
                  guide={guide}
                />
              )
            )}

          </div>
        )}

      </div>

    </div>
  );
}

// =====================================================
// GUIDE CARD
// =====================================================

function GuideCard({
  guide,
}) {
  return (
    <Link
      to={`/travel-guides/${guide._id}`}
      className="group overflow-hidden rounded-3xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-xl"
    >

      <div className="relative h-64 overflow-hidden">

        <img
          src={
            guide.coverImage ||
            "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80"
          }
          alt={
            guide.destination
          }
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6">

          <p className="text-sm font-medium text-white/80">
            {guide.state}
          </p>

          <h2 className="mt-1 text-2xl font-bold text-white">
            {guide.destination}
          </h2>

        </div>

      </div>

      <div className="p-6">

        <h3 className="text-xl font-bold text-gray-900">
          {guide.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-500">
          {guide.subtitle}
        </p>

        <div className="mt-5 flex items-center justify-between">

          <div className="flex items-center gap-2 text-sm text-gray-500">

            <Clock
              size={16}
              className="text-emerald-600"
            />

            {guide.estimatedDurationHours}
            {" "}
            hours

          </div>

          <span className="flex items-center gap-2 text-sm font-semibold text-emerald-600">

            Explore Guide

            <ArrowRight
              size={17}
              className="transition group-hover:translate-x-1"
            />

          </span>

        </div>

      </div>

    </Link>
  );
}

// =====================================================
// EMPTY
// =====================================================

function EmptyGuideState() {
  return (
    <div className="mt-10 rounded-3xl border border-gray-200 bg-white p-12 text-center">

      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
        <MapPin size={28} />
      </div>

      <h2 className="mt-5 text-xl font-bold text-gray-900">
        Your guides will appear here
      </h2>

      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
        Book and confirm an Atithi homestay to unlock the local guide for that destination.
      </p>

      <Link
        to="/explore"
        className="mt-6 inline-flex rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700"
      >
        Explore Homestays
      </Link>

    </div>
  );
}

export default TravelGuides;