import {
  useEffect,
  useState,
} from "react";

import {
  Check,
  X,
  Star,
} from "lucide-react";

import {
  getPendingReviews,
  approveReview,
  rejectReview,
} from "../services/reviewApi.js";

function AdminReviews() {
  const [reviews, setReviews] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [actionId, setActionId] =
    useState(null);

  const loadReviews =
    async () => {
      try {
        const response =
          await getPendingReviews();

        setReviews(
          response.reviews ||
            []
        );
      } catch (error) {
        console.error(
          error
        );
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    loadReviews();
  }, []);

  const handleApprove =
    async (
      reviewId
    ) => {
      try {
        setActionId(
          reviewId
        );

        await approveReview(
          reviewId
        );

        setReviews(
          (current) =>
            current.filter(
              (review) =>
                review._id !==
                reviewId
            )
        );
      } catch (error) {
        console.error(
          error
        );
      } finally {
        setActionId(null);
      }
    };

  const handleReject =
    async (
      reviewId
    ) => {
      const reason =
        window.prompt(
          "Why are you rejecting this review?"
        );

      if (
        !reason?.trim()
      ) {
        return;
      }

      try {
        setActionId(
          reviewId
        );

        await rejectReview(
          reviewId,
          reason
        );

        setReviews(
          (current) =>
            current.filter(
              (review) =>
                review._id !==
                reviewId
            )
        );
      } catch (error) {
        console.error(
          error
        );
      } finally {
        setActionId(null);
      }
    };

  if (loading) {
    return (
      <div className="p-8 text-center">
        Loading reviews...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50 p-6">

      <div className="mx-auto max-w-5xl">

        <h1 className="text-2xl font-bold text-gray-900">
          Review Moderation
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Review and approve traveler feedback before publication.
        </p>

        <div className="mt-6 space-y-4">

          {!reviews.length && (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center">
              <p className="text-sm text-gray-500">
                No pending reviews.
              </p>
            </div>
          )}

          {reviews.map(
            (review) => (
              <article
                key={
                  review._id
                }
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
              >

                <div className="flex items-start justify-between gap-5">

                  <div>

                    <h2 className="font-bold text-gray-900">
                      {review.title}
                    </h2>

                    <p className="mt-1 text-xs text-gray-500">
                      Traveler:{" "}
                      {
                        review
                          .travelerId
                          ?.name
                      }
                    </p>

                    <p className="text-xs text-gray-500">
                      Homestay:{" "}
                      {
                        review
                          .homestayId
                          ?.name
                      }
                    </p>

                  </div>

                  <div className="flex items-center gap-1">

                    <Star
                      size={16}
                      fill="currentColor"
                      className="text-yellow-500"
                    />

                    <span className="font-bold">
                      {
                        review.rating
                      }
                    </span>

                  </div>

                </div>

                <p className="mt-5 text-sm leading-6 text-gray-600">
                  {review.comment}
                </p>

                <div className="mt-5 flex gap-3">

                  <button
                    onClick={() =>
                      handleApprove(
                        review._id
                      )
                    }
                    disabled={
                      actionId ===
                      review._id
                    }
                    className="flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
                  >
                    <Check
                      size={16}
                    />

                    Approve
                  </button>

                  <button
                    onClick={() =>
                      handleReject(
                        review._id
                      )
                    }
                    disabled={
                      actionId ===
                      review._id
                    }
                    className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"
                  >
                    <X
                      size={16}
                    />

                    Reject
                  </button>

                </div>

              </article>
            )
          )}

        </div>

      </div>

    </div>
  );
}

export default AdminReviews;