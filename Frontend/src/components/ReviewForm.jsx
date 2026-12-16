import {
  useState,
} from "react";

import {
  Star,
} from "lucide-react";

import {
  createReview,
} from "../services/reviewApi.js";

function ReviewForm({
  bookingId,
  onSuccess,
}) {
  const [rating, setRating] =
    useState(0);

  const [hoverRating, setHoverRating] =
    useState(0);

  const [title, setTitle] =
    useState("");

  const [comment, setComment] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const handleSubmit =
    async (event) => {
      event.preventDefault();

      setError("");

      if (!rating) {
        setError(
          "Please select a rating."
        );

        return;
      }

      if (
        comment.trim().length <
        10
      ) {
        setError(
          "Please write at least 10 characters."
        );

        return;
      }

      try {
        setLoading(true);

        await createReview({
          bookingId,
          rating,
          title,
          comment,
        });

        setRating(0);
        setTitle("");
        setComment("");

        if (onSuccess) {
          onSuccess();
        }
      } catch (error) {
        setError(
          error.response?.data
            ?.message ||
            "Unable to submit review."
        );
      } finally {
        setLoading(false);
      }
    };

  return (
    <form
      onSubmit={
        handleSubmit
      }
      className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm"
    >

      <h3 className="text-lg font-bold text-gray-900">
        Share your experience
      </h3>

      <p className="mt-1 text-sm text-gray-500">
        Your review helps other travelers make better decisions.
      </p>

      {/* RATING */}

      <div className="mt-5">

        <p className="mb-2 text-sm font-semibold text-gray-700">
          Your rating
        </p>

        <div className="flex gap-1">

          {[1, 2, 3, 4, 5].map(
            (value) => (
              <button
                key={value}
                type="button"
                onMouseEnter={() =>
                  setHoverRating(
                    value
                  )
                }
                onMouseLeave={() =>
                  setHoverRating(
                    0
                  )
                }
                onClick={() =>
                  setRating(
                    value
                  )
                }
                className="p-1"
              >
                <Star
                  size={28}
                  fill={
                    value <=
                    (hoverRating ||
                      rating)
                      ? "currentColor"
                      : "none"
                  }
                  className={
                    value <=
                    (hoverRating ||
                      rating)
                      ? "text-yellow-500"
                      : "text-gray-300"
                  }
                />
              </button>
            )
          )}

        </div>

      </div>

      {/* TITLE */}

      <div className="mt-5">

        <label className="mb-2 block text-sm font-semibold text-gray-700">
          Review title
        </label>

        <input
          value={title}
          onChange={(event) =>
            setTitle(
              event.target.value
            )
          }
          maxLength={100}
          placeholder="What stood out?"
          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
        />

      </div>

      {/* COMMENT */}

      <div className="mt-5">

        <label className="mb-2 block text-sm font-semibold text-gray-700">
          Your review
        </label>

        <textarea
          value={comment}
          onChange={(event) =>
            setComment(
              event.target.value
            )
          }
          rows={5}
          maxLength={2000}
          placeholder="Tell us about your stay..."
          className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
        />

      </div>

      {/* ERROR */}

      {error && (
        <div className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* SUBMIT */}

      <button
        type="submit"
        disabled={loading}
        className="mt-5 w-full rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-50"
      >
        {loading
          ? "Submitting..."
          : "Submit Review"}
      </button>

    </form>
  );
}

export default ReviewForm;