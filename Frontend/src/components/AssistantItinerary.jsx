import {
  Clock,
  MapPin,
  ArrowDown,
  Sparkles,
} from "lucide-react";

function AssistantItinerary({
  itinerary = [],
}) {
  if (
    !itinerary.length
  ) {
    return null;
  }

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm">

      <div className="flex items-center gap-2">

        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
          <Sparkles
            size={17}
          />
        </div>

        <div>

          <h3 className="font-bold text-gray-900">
            Your Atithi Plan
          </h3>

          <p className="text-xs text-gray-500">
            Based on your verified destination guide
          </p>

        </div>

      </div>

      <div className="mt-5 space-y-4">

        {itinerary.map(
          (
            place,
            index
          ) => (
            <div
              key={
                place._id ||
                index
              }
            >

              <div className="flex gap-4">

                {/* NUMBER */}

                <div className="flex flex-col items-center">

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
                    {index + 1}
                  </div>

                  {index <
                    itinerary.length -
                      1 && (
                    <div className="mt-2 h-full w-px bg-gray-200" />
                  )}

                </div>

                {/* PLACE */}

                <div className="pb-4">

                  <div className="flex flex-wrap items-center gap-2">

                    <h4 className="font-bold text-gray-900">
                      {
                        place.name
                      }
                    </h4>

                    <span className="rounded-full bg-gray-100 px-2 py-1 text-[10px] font-semibold uppercase text-gray-500">
                      {
                        place.category
                      }
                    </span>

                  </div>

                  <div className="mt-2 flex flex-wrap gap-3 text-xs text-gray-500">

                    {place.estimatedTimeMinutes && (
                      <span className="flex items-center gap-1">
                        <Clock
                          size={13}
                        />
                        {
                          place.estimatedTimeMinutes
                        }{" "}
                        min
                      </span>
                    )}

                    {place.address && (
                      <span className="flex items-center gap-1">
                        <MapPin
                          size={13}
                        />
                        {
                          place.address
                        }
                      </span>
                    )}

                  </div>

                  {place.recommendationReason && (
                    <p className="mt-3 text-xs leading-5 text-gray-500">
                      {
                        place.recommendationReason
                      }
                    </p>
                  )}

                  {place.nextRecommendedStop && (
                    <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-emerald-600">

                      <ArrowDown
                        size={14}
                      />

                      Next:
                      {" "}
                      {
                        place.nextRecommendedStop
                      }

                    </div>
                  )}

                </div>

              </div>

            </div>
          )
        )}

      </div>

    </div>
  );
}

export default AssistantItinerary;  