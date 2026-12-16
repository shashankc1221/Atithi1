import {
  useEffect,
  useState,
} from "react";

import {
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  Sparkles,
  ArrowLeft,
} from "lucide-react";

import GuidePreferences from "../components/GuidePreferences.jsx";

import {
  getMyPreferences,
  savePreferences,
  generatePersonalizedGuide,
} from "../services/recommendationApi.js";

import {
  getGuideById,
} from "../services/guideApi.js";

function SmartGuide() {
  const location =
    useLocation();

  const navigate =
    useNavigate();

  const searchParams =
    new URLSearchParams(
      location.search
    );

  const guideId =
    searchParams.get(
      "guideId"
    );

  const [preferences, setPreferences] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [generating, setGenerating] =
    useState(false);

  const [error, setError] =
    useState("");

  const [guide, setGuide] =
    useState(null);

  useEffect(() => {
    loadData();
  }, [guideId]);

  const loadData =
    async () => {
      try {
        setLoading(true);

        const preferenceResponse =
          await getMyPreferences();

        setPreferences(
          preferenceResponse.preferences
        );

        if (guideId) {
          const guideResponse =
            await getGuideById(
              guideId
            );

          setGuide(
            guideResponse.guide
          );
        }
      } catch (error) {
        setError(
          error.response?.data
            ?.message ||
            "Failed to load smart guide"
        );
      } finally {
        setLoading(false);
      }
    };

  const handleSubmit =
    async (
      preferenceData
    ) => {
      try {
        setGenerating(
          true
        );

        setError("");

        await savePreferences(
          preferenceData
        );

        if (!guideId) {
          setError(
            "No destination guide selected."
          );

          return;
        }

        const response =
          await generatePersonalizedGuide(
            guideId
          );

        navigate(
          "/personalized-guide",
          {
            state: {
              result:
                response,
            },
          }
        );
      } catch (error) {
        setError(
          error.response?.data
            ?.message ||
            "Failed to create personalized guide"
        );
      } finally {
        setGenerating(
          false
        );
      }
    };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-stone-50">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50">

      <div className="mx-auto max-w-4xl px-6 py-12">

        <button
          onClick={() =>
            navigate(-1)
          }
          className="mb-8 flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-gray-900"
        >
          <ArrowLeft size={17} />
          Back
        </button>

        {error && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="mb-8">

          <div className="flex items-center gap-2 text-emerald-600">

            <Sparkles size={19} />

            <span className="text-sm font-semibold uppercase tracking-wide">
              Smart Atithi Guide
            </span>

          </div>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-gray-900">
            Plan your {guide?.destination || "trip"} your way.
          </h1>

          <p className="mt-4 text-gray-500">
            Tell Atithi what kind of experience you want and we'll build a route from your unlocked local guide.
          </p>

        </div>

        <GuidePreferences
          initialValues={
            preferences
          }
          onSubmit={
            handleSubmit
          }
          loading={
            generating
          }
        />

      </div>

    </div>
  );
}

export default SmartGuide;