const normalizeValue = (
  value
) => {
  return String(value || "")
    .trim()
    .toLowerCase();
};

const uniqueValues = (
  values = []
) => {
  return [
    ...new Set(
      values.map(
        normalizeValue
      )
    ),
  ];
};

// =====================================================
// SCORE A GUIDE PLACE
// =====================================================

export const calculatePlaceScore = (
  place,
  preferences
) => {
  let score = 0;

  const placeMoods =
    uniqueValues(
      place.mood || []
    );

  const placeTags =
    uniqueValues(
      place.tags || []
    );

  const travelerMoods =
    uniqueValues(
      preferences.moods || []
    );

  const travelerInterests =
    uniqueValues(
      preferences.interests || []
    );

  // ---------------------------------------------------
  // MOOD MATCH
  // ---------------------------------------------------

  travelerMoods.forEach(
    (mood) => {
      if (
        placeMoods.includes(
          mood
        )
      ) {
        score += 25;
      }
    }
  );

  // ---------------------------------------------------
  // INTEREST MATCH
  // ---------------------------------------------------

  travelerInterests.forEach(
    (interest) => {
      if (
        placeTags.includes(
          interest
        )
      ) {
        score += 20;
      }
    }
  );

  // ---------------------------------------------------
  // CATEGORY MATCH
  // ---------------------------------------------------

  if (
    travelerInterests.includes(
      "food"
    ) &&
    place.category === "eat"
  ) {
    score += 30;
  }

  if (
    travelerInterests.includes(
      "photography"
    ) &&
    placeMoods.includes(
      "photography"
    )
  ) {
    score += 25;
  }

  if (
    travelerInterests.includes(
      "culture"
    ) &&
    (
      placeMoods.includes(
        "culture"
      ) ||
      placeTags.includes(
        "culture"
      )
    )
  ) {
    score += 25;
  }

  if (
    travelerInterests.includes(
      "history"
    ) &&
    (
      placeMoods.includes(
        "history"
      ) ||
      placeTags.includes(
        "heritage"
      )
    )
  ) {
    score += 25;
  }

  if (
    travelerInterests.includes(
      "spirituality"
    ) &&
    (
      placeMoods.includes(
        "spiritual"
      ) ||
      placeTags.includes(
        "spiritual"
      )
    )
  ) {
    score += 25;
  }

  // ---------------------------------------------------
  // TRAVEL STYLE
  // ---------------------------------------------------

  const duration =
    Number(
      place.estimatedTimeMinutes ||
        60
    );

  if (
    preferences.travelStyle ===
      "slow" &&
    duration <= 90
  ) {
    score += 10;
  }

  if (
    preferences.travelStyle ===
      "packed" &&
    duration <= 60
  ) {
    score += 10;
  }

  if (
    preferences.travelStyle ===
      "balanced" &&
    duration <= 120
  ) {
    score += 10;
  }

  return score;
};

// =====================================================
// SORT PLACES
// =====================================================

export const rankGuidePlaces = (
  places,
  preferences
) => {
  return places
    .filter(
      (place) =>
        place.isActive !== false
    )
    .map(
      (place) => ({
        place,
        score:
          calculatePlaceScore(
            place,
            preferences
          ),
      })
    )
    .sort(
      (a, b) =>
        b.score - a.score
    );
};

// =====================================================
// BUILD ITINERARY
// =====================================================

export const buildItinerary = (
  places,
  preferences
) => {
  const availableTime =
    Number(
      preferences.availableTimeMinutes
    );

  if (
    !availableTime ||
    availableTime < 30
  ) {
    return [];
  }

  const ranked =
    rankGuidePlaces(
      places,
      preferences
    );

  const selected = [];

  let usedMinutes = 0;

  for (
    const item of ranked
  ) {
    const duration =
      Number(
        item.place
          .estimatedTimeMinutes ||
          60
      );

    if (
      usedMinutes +
        duration <=
      availableTime
    ) {
      selected.push({
        ...item.place.toObject?.() ||
          item.place,

        recommendationScore:
          item.score,

        recommendationReason:
          buildReason(
            item.place,
            preferences
          ),
      });

      usedMinutes +=
        duration;
    }
  }

  // ---------------------------------------------------
  // FALLBACK
  // ---------------------------------------------------

  if (
    selected.length === 0 &&
    ranked.length > 0
  ) {
    const first =
      ranked[0];

    selected.push({
      ...first.place.toObject?.() ||
        first.place,

      recommendationScore:
        first.score,

      recommendationReason:
        "This is the strongest match for your selected preferences.",
    });
  }

  return selected.map(
    (place, index) => ({
      ...place,

      sequence:
        index + 1,

      nextRecommendedStop:
        selected[
          index + 1
        ]?.name ||
        place.nextStop ||
        "",
    })
  );
};

// =====================================================
// RECOMMENDATION REASON
// =====================================================

const buildReason = (
  place,
  preferences
) => {
  const reasons = [];

  const moods =
    preferences.moods ||
    [];

  const interests =
    preferences.interests ||
    [];

  const placeMoods =
    place.mood || [];

  const placeTags =
    place.tags || [];

  if (
    moods.some(
      (mood) =>
        placeMoods.includes(
          mood
        )
    )
  ) {
    reasons.push(
      "matches your mood"
    );
  }

  if (
    interests.some(
      (interest) =>
        placeTags.includes(
          interest
        )
    )
  ) {
    reasons.push(
      "matches your interests"
    );
  }

  if (
    interests.includes(
      "food"
    ) &&
    place.category ===
      "eat"
  ) {
    reasons.push(
      "fits your food preference"
    );
  }

  if (
    reasons.length === 0
  ) {
    return "Recommended as part of your destination experience.";
  }

  return `Recommended because it ${reasons.join(
    " and "
  )}.`;
};