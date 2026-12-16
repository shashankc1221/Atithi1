import {
  useEffect,
  useState,
} from "react";

import {
  Star,
} from "lucide-react";

import {
  getHomestayReviews,
  createReview,
} from "../services/reviewApi.js";


function HomestayReviews({
  homestayId,
}) {
  const [reviews, setReviews] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

    const [rating, setRating] =
  useState(0);

const [title, setTitle] =
  useState("");

const [comment, setComment] =
  useState("");

const [submitting, setSubmitting] =
  useState(false);

//   const loadReviews =
//     async () => {
//       try {
//         const response =
//           await getHomestayReviews(
//             homestayId
//           );

//         setReviews(
//           response.reviews ||
//             []
//         );
//       } catch (error) {
//         console.error(
//           "Reviews error:",
//           error
//         );
//       } finally {
//         setLoading(false);
//       }
//     };



//   useEffect(() => {
//     loadReviews();
//   }, [homestayId]);

  const loadReviews =
    async () => {
      try {
        const response =
          await getHomestayReviews(
            homestayId
          );

        setReviews(
          response.reviews ||
            []
        );
      } catch (error) {
        console.error(
          "Reviews error:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

  // SUBMIT REVIEW
  const handleSubmitReview = async (e) => {
    e.preventDefault();

    if (!rating) {
      alert("Please select a rating.");
      return;
    }

    try {
      setSubmitting(true);

      await createReview({
        homestayId,
        rating,
        title,
        comment,
      });

      alert(
        "Review submitted. It will appear after admin approval."
      );

      setRating(0);
      setTitle("");
      setComment("");

      await loadReviews();
    } catch (error) {
      console.error(
        "Submit review error:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Unable to submit review."
      );
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    loadReviews();
  }, [homestayId]);

  if (loading) {
    return (
      <div className="py-8 text-center text-sm text-gray-500">
        Loading reviews...
      </div>
    );
  }

  return (
    <section className="mt-10">

      <div className="flex items-center justify-between">

        <div>

          <h2 className="text-2xl font-bold text-gray-900">
            Guest Reviews
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Reviews from verified Atithi travelers
          </p>

        </div>

        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          {reviews.length} reviews
        </span>

      </div>

      {!reviews.length ? (
        <div className="mt-6 rounded-2xl border border-dashed border-gray-300 p-8 text-center">
          <p className="text-sm text-gray-500">
            No approved reviews yet.
          </p>
        </div>
      ) : (
        <div className="mt-6 space-y-4">

          {reviews.map(
            (review) => (
              <article
                key={
                  review._id
                }
                className="rounded-2xl border border-gray-200 bg-white p-5"
              >

                <div className="flex items-start justify-between gap-4">

                  <div>

                    <h3 className="font-bold text-gray-900">
                      {review.title}
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      By{" "}
                      {
                        review
                          .travelerId
                          ?.name ||
                        "Verified traveler"
                      }
                    </p>

                  </div>

                  <div className="flex items-center gap-1">

                    <Star
                      size={15}
                      fill="currentColor"
                      className="text-yellow-500"
                    />

                    <span className="text-sm font-bold">
                      {
                        review.rating
                      }
                    </span>

                  </div>

                </div>

                <p className="mt-4 text-sm leading-6 text-gray-600">
                  {review.comment}
                </p>

                <p className="mt-4 text-xs text-gray-400">
                  {new Date(
                    review.createdAt
                  ).toLocaleDateString()}
                </p>

              </article>
            )
          )}

        </div>
      )}

    </section>
  );
}

export default HomestayReviews;