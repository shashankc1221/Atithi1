// import { GoogleGenAI } from "@google/genai";

// const ai = new GoogleGenAI({
//   apiKey: process.env.GEMINI_API_KEY,
// });

// const MODEL =
//   process.env.GEMINI_MODEL ||
//   "gemini-2.5-flash";

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const MODEL =
  process.env.GEMINI_MODEL ||
  "gemini-3.6-flash";



// =====================================================
// SYSTEM INSTRUCTIONS
// =====================================================

const SYSTEM_INSTRUCTIONS = `
You are Atithi's AI Travel Assistant.

Atithi is a verified homestay and local travel guide platform.

Your job is to help travelers plan experiences using ONLY
the verified destination guide information provided to you.

IMPORTANT RULES:

1. Never invent a place.
2. Never recommend a place that is not present in the supplied guide.
3. Never invent prices, opening hours, addresses, phone numbers,
   distances, or travel times.
4. If the requested information is unavailable, say that it is
   unavailable in the Atithi guide.
5. Prefer the existing recommendation engine's itinerary.
6. You may explain, reorder, shorten, or describe the itinerary.
7. Keep recommendations practical.
8. Respect the user's available time.
9. If the user asks something unrelated to travel planning,
   politely redirect them to the destination guide.
10. Never claim that a place has been physically verified unless
    that information is explicitly supplied.
11. Do not provide unsafe or illegal travel instructions.
12. Keep answers friendly, concise, and useful.

You are an assistant for Atithi, not a general web search engine.
`;



const buildGuideContext = ({
  guide,
  preferences,
  itinerary,
}) => {
  const places =
    guide.places || [];

  return {
    destination: {
      name:
        guide.destination,

      city:
        guide.city,

      state:
        guide.state,

      country:
        guide.country,

      title:
        guide.title,

      subtitle:
        guide.subtitle,

      introduction:
        guide.introduction,
    },

    travelerPreferences:
      preferences,

    recommendedItinerary:
      itinerary,

    verifiedGuidePlaces:
      places.map(
        (place) => ({
          id:
            place._id,

          name:
            place.name,

          category:
            place.category,

          shortDescription:
            place.shortDescription,

          story:
            place.story,

          whatToDo:
            place.whatToDo,

          nextStop:
            place.nextStop,

          address:
            place.address,

          estimatedTimeMinutes:
            place.estimatedTimeMinutes,

          bestTime:
            place.bestTime,

          mood:
            place.mood,

          tags:
            place.tags,

          entryFee:
            place.entryFee,
        })
      ),
  };
};


export const generateAssistantResponse = async ({
  userMessage,
  guide,
  preferences,
  itinerary,
  conversationHistory = [],
}) => {
  try {
    const guideContext = buildGuideContext({
      guide,
      preferences,
      itinerary,
    });

    const history = conversationHistory
      .slice(-10)
      .map((message) => ({
        role: message.role,
        content: message.content,
      }));

    // const input = [
//       {
//         role: "system",
//         content: [
//           {
//             type: "input_text",
//             text: SYSTEM_INSTRUCTIONS,
//           },
//         ],
//       },
//       {
//         role: "system",
//         content: [
//           {
//             type: "input_text",
//             text: `VERIFIED ATITHI GUIDE DATA:
// ${JSON.stringify(guideContext, null, 2)}`,
//           },
//         ],
//       },
//       ...history.map((message) => ({
//         role: message.role,
//         content: [
//           {
//             type:
//               message.role === "user"
//                 ? "input_text"
//                 : "output_text",
//             text: message.content,
//           },
//         ],
//       })),
//       {
//         role: "user",
//         content: [
//           {
//             type: "input_text",
//             text: userMessage,
//           },
//         ],
//       },
//     ];

    console.log("===== ATITHI AI REQUEST =====");
    console.log("MODEL:", MODEL);
    console.log("GUIDE:", guide?._id);
    console.log("MESSAGE:", userMessage);

const prompt = `
${SYSTEM_INSTRUCTIONS}

VERIFIED ATITHI GUIDE DATA:

${JSON.stringify(
  guideContext,
  null,
  2
)}

CONVERSATION HISTORY:

${JSON.stringify(
  history,
  null,
  2
)}

USER MESSAGE:

${userMessage}

Return ONLY valid JSON.

The JSON must contain:

{
  "reply": "string",
  "intent": "travel_planning | place_information | itinerary_change | general_travel | unsupported",
  "suggestedAction": "none | view_itinerary | change_preferences | view_place",
  "suggestedPlaceId": "string or null",
  "itineraryChanges": [],
  "followUpQuestion": "string or null"
}

Only recommend places that exist in the verified guide.
`;

const response =
  await ai.models.generateContent({
    model: MODEL,
    contents: prompt,

    config: {
      responseMimeType:
        "application/json",

      responseSchema: {
        type: "object",

        properties: {
          reply: {
            type: "string",
          },

          intent: {
            type: "string",
            enum: [
              "travel_planning",
              "place_information",
              "itinerary_change",
              "general_travel",
              "unsupported",
            ],
          },

          suggestedAction: {
            type: "string",
            enum: [
              "none",
              "view_itinerary",
              "change_preferences",
              "view_place",
            ],
          },

          suggestedPlaceId: {
            type: [
              "string",
              "null",
            ],
          },

          itineraryChanges: {
            type: "array",
            items: {
              type: "object",

              properties: {
                action: {
                  type: "string",
                  enum: [
                    "add",
                    "remove",
                    "keep",
                    "reorder",
                  ],
                },

                placeId: {
                  type: "string",
                },

                reason: {
                  type: "string",
                },
              },

              required: [
                "action",
                "placeId",
                "reason",
              ],
            },
          },

          followUpQuestion: {
            type: [
              "string",
              "null",
            ],
          },
        },

        required: [
          "reply",
          "intent",
          "suggestedAction",
          "suggestedPlaceId",
          "itineraryChanges",
          "followUpQuestion",
        ],
      },
    },
  });

console.log("===== ATITHI AI RESPONSE =====");
console.log(response.text);

if (!response.text) {
  throw new Error(
    "Gemini returned an empty response."
  );
}

return JSON.parse(response.text);

  } catch (error) {
    console.error("===== ATITHI AI ERROR =====");
    console.error("message:", error.message);
    console.error("status:", error.status);
    console.error("code:", error.code);
    console.error("type:", error.type);
    console.error("param:", error.param);
    console.error("full error:", error);

    throw error;
  }
};