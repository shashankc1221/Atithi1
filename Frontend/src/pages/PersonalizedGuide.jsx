import {
  useEffect,
} from "react";

import {
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  Clock,
  MapPin,
  Sparkles,
  Utensils,
  Camera,
} from "lucide-react";

function PersonalizedGuide() {
  const location =
    useLocation();

  const navigate =
    useNavigate();

  const result =
    location.state?.result;

  useEffect(() => {
    if (!result) {
      navigate(
        "/travel-guides"
      );
    }
  }, [
    result,
    navigate,
  ]);

  if (!result) {
    return null;
  }

  const {
    guide,
    preferences,
    itinerary,
    summary,
  } = result;

  return (
    <div className="min-h-screen bg-stone-50">

      {/* HERO */}

      <section className="relative overflow-hidden bg-emerald-950">

        <div className="mx-auto max-w-6xl px-6 py-14 text-white">

          <button
            onClick={() =>
              navigate(-1)
            }
            className="mb-8 flex items-center gap-2 text-sm text-white/70 hover:text-white"
          >
            <ArrowLeft
              size={17}
            />
            Change Preferences
          </button>

          <div className="flex items-center gap-2 text-emerald-300">

            <Sparkles
              size={19}
            />

            <span className="text-sm font-semibold uppercase tracking-[0.15em]">
              Your Atithi Plan
            </span>

          </div>

          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
            {guide.destination}
          </h1>

          <p className="mt-4 max-w-2xl text-lg text-white/70">
            {guide.subtitle}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">

            <SummaryPill
              icon={
                <Clock size={16} />
              }
              text={`${summary.totalMinutes} min planned`}
            />

            <SummaryPill
              icon={
                <MapPin size={16} />
              }
              text={`${summary.places} places`}
            />

            <SummaryPill
              text={`${preferences.travelStyle} pace`}
            />

          </div>

        </div>

      </section>

      {/* CONTENT */}

      <main className="mx-auto max-w-4xl px-6 py-12">

        <div className="mb-8 rounded-3xl border border-emerald-100 bg-emerald-50 p-6">

          <p className="text-sm font-semibold text-emerald-700">
            Why this route?
          </p>

          <p className="mt-2 text-sm leading-6 text-emerald-900/70">
            Your itinerary was selected using your available time, mood, interests and preferred travel pace.
          </p>

        </div>

        <div className="relative">

          <div className="absolute bottom-0 left-5 top-0 w-px bg-gray-200" />

          <div className="space-y-8">

            {itinerary.map(
              (
                place,
                index
              ) => (
                <ItineraryCard
                  key={
                    place._id ||
                    index
                  }
                  place={
                    place
                  }
                  index={
                    index
                  }
                />
              )
            )}

          </div>

        </div>

      </main>

    </div>
  );
}

// =====================================================
// ITINERARY CARD
// =====================================================

function ItineraryCard({
  place,
  index,
}) {
  const icon =
    place.category ===
    "eat" ? (
      <Utensils size={17} />
    ) : place.category ===
      "see" ? (
      <Camera size={17} />
    ) : (
      <Sparkles size={17} />
    );

  return (
    <article className="relative pl-14">

      <div className="absolute left-0 top-5 flex h-10 w-10 items-center justify-center rounded-full border-4 border-stone-50 bg-emerald-600 text-sm font-bold text-white shadow">
        {index + 1}
      </div>

      <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">

        {place.images?.[0] && (
          <img
            src={
              place.images[0]
            }
            alt={
              place.name
            }
            className="h-56 w-full object-cover"
          />
        )}

        <div className="p-6">

          <div className="flex flex-wrap items-center gap-2">

            <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold uppercase text-emerald-700">
              {icon}
              {
                place.category
              }
            </span>

            <span className="flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-600">
              <Clock size={14} />
              {
                place.estimatedTimeMinutes
              }{" "}
              min
            </span>

          </div>

          <h2 className="mt-4 text-2xl font-bold text-gray-900">
            {place.name}
          </h2>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            {
              place.shortDescription
            }
          </p>

          <div className="mt-5 rounded-2xl bg-stone-50 p-4">

            <p className="text-xs font-bold uppercase tracking-wide text-emerald-600">
              Why Atithi picked this
            </p>

            <p className="mt-2 text-sm leading-6 text-gray-600">
              {
                place.recommendationReason
              }
            </p>

          </div>

          {place.nextRecommendedStop && (
            <div className="mt-5 flex items-center justify-between rounded-2xl border border-gray-100 p-4">

              <div>

                <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                  Next Stop
                </p>

                <p className="mt-1 font-semibold text-gray-900">
                  {
                    place.nextRecommendedStop
                  }
                </p>

              </div>

              <ArrowRight
                size={18}
                className="text-emerald-600"
              />

            </div>
          )}

        </div>

      </div>

    </article>
  );
}

// =====================================================
// SUMMARY PILL
// =====================================================

function SummaryPill({
  icon,
  text,
}) {
  return (
    <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm backdrop-blur">
      {icon}
      {text}
    </div>
  );
}

export default PersonalizedGuide;