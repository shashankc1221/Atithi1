import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  ArrowLeft,
  Sparkles,
  MapPin,
  RotateCcw,
} from "lucide-react";

import ChatMessage from "../components/ChatMessage.jsx";

import ChatInput from "../components/ChatInput.jsx";

import AssistantItinerary from "../components/AssistantItinerary.jsx";

import {
  sendAssistantMessage,
  getConversation,
} from "../services/assistantApi.js";

import {
  getGuideById,
} from "../services/guideApi.js";

function TravelAssistant() {
  const location =
    useLocation();

  const navigate =
    useNavigate();

  const searchParams =
    useMemo(
      () =>
        new URLSearchParams(
          location.search
        ),
      [location.search]
    );

  const guideId =
    searchParams.get(
      "guideId"
    );

  const conversationIdFromUrl =
    searchParams.get(
      "conversationId"
    );

  const [guide, setGuide] =
    useState(null);

  const [messages, setMessages] =
    useState([]);

  const [conversationId, setConversationId] =
    useState(
      conversationIdFromUrl
    );

  const [itinerary, setItinerary] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [sending, setSending] =
    useState(false);

  const [error, setError] =
    useState("");

  // ===================================================
  // LOAD
  // ===================================================

  useEffect(() => {
    loadAssistant();
  }, [
    guideId,
    conversationIdFromUrl,
  ]);

  const loadAssistant =
    async () => {
      if (!guideId) {
        setError(
          "No destination guide selected."
        );

        setLoading(false);

        return;
      }

      try {
        setLoading(true);

        setError("");

        const guideResponse =
          await getGuideById(
            guideId
          );

        setGuide(
          guideResponse.guide
        );

        if (
          conversationIdFromUrl
        ) {
          const conversationResponse =
            await getConversation(
              conversationIdFromUrl
            );

          const conversation =
            conversationResponse.conversation;

          setConversationId(
            conversation._id
          );

          setMessages(
            conversation.messages ||
              []
          );

          setItinerary(
            conversation.lastItinerary ||
              []
          );
        } else {
          setMessages([
            {
              role:
                "assistant",

              content:
                `Hi! I'm Atithi's travel assistant for ${guideResponse.guide.destination}. Tell me what kind of experience you're looking for, and I'll help you plan from the verified local guide.`,
            },
          ]);
        }
      } catch (error) {
        console.error(
          error
        );

        setError(
          error.response?.data
            ?.message ||
            "Unable to load the travel assistant."
        );
      } finally {
        setLoading(false);
      }
    };

  // ===================================================
  // SEND MESSAGE
  // ===================================================

  const handleSend =
    async (
      message
    ) => {
      if (
        !guideId ||
        !message.trim()
      ) {
        return;
      }

      const userMessage = {
        role: "user",

        content:
          message,
      };

      setMessages(
        (current) => [
          ...current,
          userMessage,
        ]
      );

      setSending(true);

      setError("");

      try {
        const response =
          await sendAssistantMessage(
            {
              guideId,

              message,

              conversationId,
            }
          );

        setConversationId(
          response.conversationId
        );

        setMessages(
          (current) => [
            ...current,

            {
              role:
                "assistant",

              content:
                response
                  .response
                  ?.reply ||
                "I couldn't generate a response.",
            },
          ]
        );

        setItinerary(
          response.itinerary ||
            []
        );

        // Keep URL shareable
        window.history.replaceState(
          {},
          "",
          `/travel-assistant?guideId=${guideId}&conversationId=${response.conversationId}`
        );
      } catch (error) {
        console.error(
          error
        );

        setError(
          error.response?.data
            ?.message ||
            "Unable to send your message."
        );
      } finally {
        setSending(false);
      }
    };

  // ===================================================
  // NEW CHAT
  // ===================================================

  const handleNewChat =
    () => {
      setConversationId(
        null
      );

      setItinerary([]);

      setMessages([
        {
          role:
            "assistant",

          content:
            `Hi! I'm Atithi's travel assistant for ${guide?.destination || "your destination"}. What kind of trip are you planning?`,
        },
      ]);

      window.history.replaceState(
        {},
        "",
        `/travel-assistant?guideId=${guideId}`
      );
    };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-stone-50">

        <div className="text-center">

          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-emerald-100 border-t-emerald-600" />

          <p className="mt-4 text-sm text-gray-500">
            Preparing your Atithi guide...
          </p>

        </div>

      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col bg-stone-50">

      {/* =================================================
          HEADER
      ================================================= */}

      <header className="shrink-0 border-b border-gray-200 bg-white">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">

          <div className="flex items-center gap-3">

            <button
              onClick={() =>
                navigate(-1)
              }
              className="flex h-9 w-9 items-center justify-center rounded-xl hover:bg-gray-100"
            >
              <ArrowLeft
                size={18}
              />
            </button>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <Sparkles
                size={19}
              />
            </div>

            <div>

              <h1 className="font-bold text-gray-900">
                Atithi AI
              </h1>

              <div className="flex items-center gap-1 text-xs text-gray-500">

                <MapPin
                  size={12}
                />

                {guide?.destination ||
                  "Travel Guide"}

              </div>

            </div>

          </div>

          <button
            onClick={
              handleNewChat
            }
            className="flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-50"
          >
            <RotateCcw
              size={14}
            />

            <span className="hidden sm:inline">
              New Chat
            </span>
          </button>

        </div>

      </header>

      {/* =================================================
          MAIN
      ================================================= */}

      <main className="min-h-0 flex-1">

        <div className="mx-auto flex h-full max-w-7xl">

          {/* CHAT */}

          <section className="flex min-w-0 flex-1 flex-col">

            {/* MESSAGES */}

            <div className="min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-6">

              <div className="mx-auto max-w-4xl space-y-5">

                <div className="mb-6 flex flex-wrap gap-2">
    {[
      "I have 4 hours. Plan my trip.",
      "What should I see first?",
      "I want local food.",
      "Make my trip relaxed.",
    ].map((prompt) => (
      <button
        key={prompt}
        onClick={() => handleSend(prompt)}
        disabled={sending}
        className="rounded-full border border-gray-200 bg-white px-4 py-2 text-xs font-medium text-gray-600 hover:border-emerald-300 hover:text-emerald-700 disabled:opacity-50"
      >
        {prompt}
      </button>
    ))}
  </div>

                {messages.map(
                  (
                    message,
                    index
                  ) => (
                    <ChatMessage
                      key={
                        `${index}-${message.role}`
                      }
                      message={
                        message
                      }
                    />
                  )
                )}

                {sending && (
                  <div className="flex items-center gap-3">

                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-600 text-white">
                      <Sparkles
                        size={17}
                      />
                    </div>

                    <div className="rounded-2xl rounded-tl-md border border-gray-200 bg-white px-4 py-3 shadow-sm">

                      <div className="flex gap-1">

                        <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400" />

                        <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400 [animation-delay:150ms]" />

                        <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400 [animation-delay:300ms]" />

                      </div>

                    </div>

                  </div>
                )}

                {error && (
                  <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    {error}
                  </div>
                )}

              </div>

            </div>

            {/* INPUT */}

            <ChatInput
              onSend={
                handleSend
              }
              loading={
                sending
              }
            />

          </section>

          {/* ITINERARY SIDEBAR */}

          <aside className="hidden w-[380px] shrink-0 overflow-y-auto border-l border-gray-200 bg-white p-5 xl:block">

            {itinerary.length >
            0 ? (
              <AssistantItinerary
                itinerary={
                  itinerary
                }
              />
            ) : (
              <div className="flex h-full items-center justify-center">

                <div className="max-w-xs text-center">

                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                    <Sparkles
                      size={21}
                    />
                  </div>

                  <h3 className="mt-4 font-bold text-gray-900">
                    Your plan will appear here
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    Tell Atithi how much time you have and what you want to experience.
                  </p>

                </div>

              </div>
            )}

          </aside>

        </div>

      </main>

    </div>
  );
}

export default TravelAssistant;