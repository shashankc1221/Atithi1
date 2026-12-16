import {
  useState,
} from "react";

import {
  Clock,
  Heart,
  Sparkles,
  Utensils,
  Camera,
  Landmark,
} from "lucide-react";

const MOODS = [
  {
    value: "relaxed",
    label: "Relaxed",
  },
  {
    value: "adventure",
    label: "Adventure",
  },
  {
    value: "culture",
    label: "Culture",
  },
  {
    value: "foodie",
    label: "Foodie",
  },
  {
    value: "spiritual",
    label: "Spiritual",
  },
  {
    value: "family",
    label: "Family",
  },
  {
    value: "romantic",
    label: "Romantic",
  },
  {
    value: "photography",
    label: "Photography",
  },
  {
    value: "history",
    label: "History",
  },
];

const INTERESTS = [
  {
    value: "temples",
    label: "Temples",
  },
  {
    value: "history",
    label: "History",
  },
  {
    value: "culture",
    label: "Culture",
  },
  {
    value: "food",
    label: "Food",
  },
  {
    value: "nature",
    label: "Nature",
  },
  {
    value: "shopping",
    label: "Shopping",
  },
  {
    value: "photography",
    label: "Photography",
  },
  {
    value: "architecture",
    label: "Architecture",
  },
  {
    value: "local-life",
    label: "Local Life",
  },
  {
    value: "spirituality",
    label: "Spirituality",
  },
];

function GuidePreferences({
  onSubmit,
  initialValues,
  loading = false,
}) {
  const [time, setTime] =
    useState(
      initialValues
        ?.availableTimeMinutes ||
        240
    );

  const [moods, setMoods] =
    useState(
      initialValues
        ?.moods || []
    );

  const [interests, setInterests] =
    useState(
      initialValues
        ?.interests || []
    );

  const [travelStyle, setTravelStyle] =
    useState(
      initialValues
        ?.travelStyle ||
        "balanced"
    );

  const toggleValue = (
    value,
    current,
    setter
  ) => {
    setter(
      current.includes(value)
        ? current.filter(
            (item) =>
              item !== value
          )
        : [
            ...current,
            value,
          ]
    );
  };

  const handleSubmit =
    (event) => {
      event.preventDefault();

      onSubmit({
        availableTimeMinutes:
          Number(time),

        moods,

        interests,

        travelStyle,
      });
    };

  return (
    <form
      onSubmit={
        handleSubmit
      }
      className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm"
    >

      {/* HEADER */}

      <div>

        <div className="flex items-center gap-2 text-emerald-600">

          <Sparkles size={19} />

          <span className="text-sm font-semibold uppercase tracking-wide">
            Personalize Your Guide
          </span>

        </div>

        <h2 className="mt-3 text-2xl font-bold text-gray-900">
          Tell us how you want to travel.
        </h2>

        <p className="mt-2 text-sm leading-6 text-gray-500">
          We'll build a local route around your available time and interests.
        </p>

      </div>

      {/* TIME */}

      <section className="mt-8">

        <div className="flex items-center gap-2">

          <Clock
            size={18}
            className="text-emerald-600"
          />

          <h3 className="font-bold text-gray-900">
            How much time do you have?
          </h3>

        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">

          {[
            {
              value: 120,
              label: "2 Hours",
            },
            {
              value: 240,
              label: "4 Hours",
            },
            {
              value: 360,
              label: "6 Hours",
            },
            {
              value: 480,
              label: "8 Hours",
            },
          ].map(
            (option) => (
              <button
                key={
                  option.value
                }
                type="button"
                onClick={() =>
                  setTime(
                    option.value
                  )
                }
                className={
                  time ===
                  option.value
                    ? "rounded-2xl bg-emerald-600 px-4 py-4 text-sm font-semibold text-white"
                    : "rounded-2xl border border-gray-200 bg-white px-4 py-4 text-sm font-semibold text-gray-600 hover:border-emerald-300"
                }
              >
                {
                  option.label
                }
              </button>
            )
          )}

        </div>

      </section>

      {/* MOOD */}

      <section className="mt-8">

        <div className="flex items-center gap-2">

          <Heart
            size={18}
            className="text-emerald-600"
          />

          <h3 className="font-bold text-gray-900">
            What's your mood?
          </h3>

        </div>

        <div className="mt-4 flex flex-wrap gap-2">

          {MOODS.map(
            (mood) => (
              <button
                key={
                  mood.value
                }
                type="button"
                onClick={() =>
                  toggleValue(
                    mood.value,
                    moods,
                    setMoods
                  )
                }
                className={
                  moods.includes(
                    mood.value
                  )
                    ? "rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white"
                    : "rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-600 hover:border-emerald-300"
                }
              >
                {
                  mood.label
                }
              </button>
            )
          )}

        </div>

      </section>

      {/* INTERESTS */}

      <section className="mt-8">

        <div className="flex items-center gap-2">

          <Camera
            size={18}
            className="text-emerald-600"
          />

          <h3 className="font-bold text-gray-900">
            What interests you?
          </h3>

        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-2 md:grid-cols-3">

          {INTERESTS.map(
            (interest) => (
              <button
                key={
                  interest.value
                }
                type="button"
                onClick={() =>
                  toggleValue(
                    interest.value,
                    interests,
                    setInterests
                  )
                }
                className={
                  interests.includes(
                    interest.value
                  )
                    ? "rounded-xl bg-emerald-50 px-4 py-3 text-left text-sm font-semibold text-emerald-700 ring-1 ring-emerald-200"
                    : "rounded-xl border border-gray-200 px-4 py-3 text-left text-sm text-gray-600 hover:border-emerald-300"
                }
              >
                {
                  interest.label
                }
              </button>
            )
          )}

        </div>

      </section>

      {/* TRAVEL STYLE */}

      <section className="mt-8">

        <div className="flex items-center gap-2">

          <Landmark
            size={18}
            className="text-emerald-600"
          />

          <h3 className="font-bold text-gray-900">
            What's your travel style?
          </h3>

        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">

          {[
            {
              value: "slow",
              label: "Slow",
              description:
                "Fewer places, more time.",
            },
            {
              value: "balanced",
              label: "Balanced",
              description:
                "A comfortable mix.",
            },
            {
              value: "packed",
              label: "Packed",
              description:
                "See as much as possible.",
            },
          ].map(
            (style) => (
              <button
                key={
                  style.value
                }
                type="button"
                onClick={() =>
                  setTravelStyle(
                    style.value
                  )
                }
                className={
                  travelStyle ===
                  style.value
                    ? "rounded-2xl bg-emerald-600 p-4 text-left text-white"
                    : "rounded-2xl border border-gray-200 p-4 text-left text-gray-700"
                }
              >

                <p className="font-bold">
                  {
                    style.label
                  }
                </p>

                <p className="mt-1 text-xs opacity-75">
                  {
                    style.description
                  }
                </p>

              </button>
            )
          )}

        </div>

      </section>

      {/* SUBMIT */}

      <button
        type="submit"
        disabled={loading}
        className="mt-8 w-full rounded-2xl bg-emerald-600 px-6 py-4 font-bold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading
          ? "Building Your Guide..."
          : "Create My Travel Plan"}
      </button>

    </form>
  );
}

export default GuidePreferences;