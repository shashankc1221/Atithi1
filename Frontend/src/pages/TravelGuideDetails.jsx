import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  ArrowRight,
  Clock,
  MapPin,
  Navigation,
  Utensils,
  Camera,
  Sparkles,
  IndianRupee,
} from "lucide-react";

import {
  Link,
  useParams,
} from "react-router-dom";

import {
  getGuideById,
} from "../services/guideApi.js";






function TravelGuideDetails() {
  const {
    id,
  } = useParams();

  const [guide, setGuide] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [activeCategory, setActiveCategory] =
    useState("all");

  useEffect(() => {
    loadGuide();
  }, [id]);

  const loadGuide =
    async () => {
      try {
        const response =
          await getGuideById(id);

        setGuide(
          response.guide
        );
      } catch (error) {
        setError(
          error.response?.data
            ?.message ||
            "Unable to load guide"
        );
      } finally {
        setLoading(false);
      }
    };

  const filteredPlaces =
    useMemo(() => {
      if (!guide) {
        return [];
      }

      if (
        activeCategory ===
        "all"
      ) {
        return guide.places;
      }

      return guide.places.filter(
        (place) =>
          place.category ===
          activeCategory
      );
    }, [
      guide,
      activeCategory,
    ]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-stone-50">
        Loading your guide...
      </div>
    );
  }

  if (error || !guide) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-stone-50 px-6">

        <div className="max-w-md text-center">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-50 text-amber-600">
            <Sparkles size={28} />
          </div>

          <h1 className="mt-5 text-2xl font-bold text-gray-900">
            Travel guide unavailable
          </h1>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            {error ||
              "We could not load this guide."}
          </p>

          <Link
            to="/travel-guides"
            className="mt-6 inline-flex rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white"
          >
            Back to Guides
          </Link>

        </div>

      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50">

      {/* ================================================= */}
      {/* HERO */}
      {/* ================================================= */}

      <section className="relative h-[500px] overflow-hidden">

        <img
          src={
            guide.coverImage ||
            "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1600&q=80"
          }
          alt={
            guide.destination
          }
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />

        <div className="relative mx-auto flex h-full max-w-6xl items-end px-6 pb-12">

          <div className="max-w-3xl text-white">

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">
              Atithi Local Guide
            </p>

            <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl">
              {guide.destination}
            </h1>

            <p className="mt-4 text-lg text-white/80">
              {guide.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">

              <div className="flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm backdrop-blur">
                <Clock size={16} />

                {guide.estimatedDurationHours}
                {" "}
                hour experience
              </div>

              <div className="flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm backdrop-blur">
                <MapPin size={16} />

                {guide.city},{" "}
                {guide.state}
              </div>

            </div>

          {/* <Link
  to={`/smart-guide?guideId=${guide._id}`}
  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
>
  <Sparkles size={18} />
  Build My Travel Plan
</Link> */}

<div className="mt-6 flex flex-wrap gap-3">
  <Link
    to={`/smart-guide?guideId=${guide._id}`}
    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
  >
    <Sparkles size={18} />
    Build My Travel Plan
  </Link>

  <Link
    to={`/travel-assistant?guideId=${guide._id}`}
    className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/15 px-5 py-3 font-semibold text-white backdrop-blur hover:bg-white/25"
  >
    <Sparkles size={18} />
    Ask Atithi AI
  </Link>
</div>


          </div>

        </div>

      </section>

      {/* ================================================= */}
      {/* INTRO */}
      {/* ================================================= */}

      <section className="mx-auto max-w-4xl px-6 py-12">

        <div className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm sm:p-10">

          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-600">
            Before You Go
          </p>

          <p className="mt-4 text-lg leading-8 text-gray-600">
            {guide.introduction}
          </p>

        </div>

      </section>

      {/* ================================================= */}
      {/* CATEGORY FILTER */}
      {/* ================================================= */}

      <section className="mx-auto max-w-6xl px-6">

        <div className="flex flex-wrap gap-3">

          <CategoryButton
            active={
              activeCategory ===
              "all"
            }
            onClick={() =>
              setActiveCategory(
                "all"
              )
            }
            label="Everything"
          />

          <CategoryButton
            active={
              activeCategory ===
              "see"
            }
            onClick={() =>
              setActiveCategory(
                "see"
              )
            }
            label="See"
            icon={
              <Camera size={16} />
            }
          />

          <CategoryButton
            active={
              activeCategory ===
              "eat"
            }
            onClick={() =>
              setActiveCategory(
                "eat"
              )
            }
            label="Eat"
            icon={
              <Utensils size={16} />
            }
          />

          <CategoryButton
            active={
              activeCategory ===
              "do"
            }
            onClick={() =>
              setActiveCategory(
                "do"
              )
            }
            label="Do"
            icon={
              <Sparkles size={16} />
            }
          />

        </div>

      </section>

      {/* ================================================= */}
      {/* GUIDE PLACES */}
      {/* ================================================= */}

      <section className="mx-auto max-w-6xl px-6 py-10">

        <div className="space-y-8">

          {filteredPlaces.map(
            (place, index) => (
              <GuidePlace
                key={
                  place._id ||
                  index
                }
                place={place}
                index={
                  index + 1
                }
              />
            )
          )}

        </div>

      </section>

    </div>
  );
}

// =====================================================
// CATEGORY BUTTON
// =====================================================

function CategoryButton({
  active,
  onClick,
  label,
  icon,
}) {
  return (
    <button
      onClick={onClick}
      className={
        active
          ? "flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white"
          : "flex items-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-2.5 text-sm font-semibold text-gray-600 hover:border-emerald-300 hover:text-emerald-600"
      }
    >
      {icon}
      {label}
    </button>
  );
}

// =====================================================
// GUIDE PLACE
// =====================================================

function GuidePlace({
  place,
  index,
}) {
  const categoryIcon =
    place.category ===
    "eat" ? (
      <Utensils size={18} />
    ) : place.category ===
      "do" ? (
      <Sparkles size={18} />
    ) : (
      <Camera size={18} />
    );

  return (
    <article className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">

      <div className="grid lg:grid-cols-2">

        {/* Image */}

        <div className="relative min-h-[320px]">

          <img
            src={
              place.images?.[0] ||
              "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1000&q=80"
            }
            alt={
              place.name
            }
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white font-bold text-gray-900 shadow">
            {index}
          </div>

          <div className="absolute bottom-5 left-5">

            <span className="flex items-center gap-2 rounded-full bg-black/60 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white backdrop-blur">
              {categoryIcon}

              {place.category}
            </span>

          </div>

        </div>

        {/* Content */}

        <div className="p-7 sm:p-9">

          <h2 className="text-2xl font-bold text-gray-900">
            {place.name}
          </h2>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            {place.shortDescription}
          </p>

          {/* Story */}

          <div className="mt-7">

            <p className="text-xs font-bold uppercase tracking-[0.15em] text-emerald-600">
              The Story
            </p>

            <p className="mt-2 leading-7 text-gray-600">
              {place.story}
            </p>

          </div>

          {/* What to do */}

          {place.whatToDo
            ?.length > 0 && (
            <div className="mt-7">

              <p className="text-xs font-bold uppercase tracking-[0.15em] text-emerald-600">
                What To Do
              </p>

              <ul className="mt-3 space-y-2">

                {place.whatToDo.map(
                  (
                    item,
                    itemIndex
                  ) => (
                    <li
                      key={
                        itemIndex
                      }
                      className="flex gap-3 text-sm text-gray-600"
                    >
                      <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald-500" />

                      {item}
                    </li>
                  )
                )}

              </ul>

            </div>
          )}

          {/* Meta */}

          <div className="mt-7 flex flex-wrap gap-2">

            <Meta
              icon={
                <Clock
                  size={15}
                />
              }
              value={`${place.estimatedTimeMinutes} min`}
            />

            {place.bestTime && (
              <Meta
                value={
                  place.bestTime
                }
              />
            )}

            {place.entryFee >
              0 && (
              <Meta
                icon={
                  <IndianRupee
                    size={15}
                  />
                }
                value={`${place.entryFee}`}
              />
            )}

          </div>

          {/* Address */}

          {place.address && (
            <div className="mt-5 flex gap-2 text-sm text-gray-500">

              <MapPin
                size={17}
                className="mt-0.5 flex-shrink-0 text-emerald-600"
              />

              {place.address}

            </div>
          )}

          {/* Next stop */}

          {place.nextStop && (
            <div className="mt-7 rounded-2xl bg-emerald-50 p-4">

              <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">
                Where To Go Next
              </p>

              <div className="mt-2 flex items-center gap-2 font-semibold text-emerald-900">

                <Navigation
                  size={17}
                />

                {place.nextStop}

                <ArrowRight
                  size={16}
                />

              </div>

            </div>
          )}

        </div>

      </div>

    </article>
  );
}

function Meta({
  icon,
  value,
}) {
  return (
    <span className="flex items-center gap-1.5 rounded-full bg-stone-100 px-3 py-1.5 text-xs font-medium text-gray-600">
      {icon}
      {value}
    </span>
  );
}

export default TravelGuideDetails;