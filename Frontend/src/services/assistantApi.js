import api from "./api.js";

// =====================================================
// SEND MESSAGE TO AI ASSISTANT
// =====================================================

export const sendAssistantMessage =
  async ({
    guideId,
    message,
    conversationId = null,
  }) => {
    const response =
      await api.post(
        "/assistant/chat",
        {
          guideId,
          message,
          conversationId,
        }
      );

    return response.data;
  };

// =====================================================
// GET PREVIOUS CONVERSATION
// =====================================================

export const getConversation =
  async (
    conversationId
  ) => {
    const response =
      await api.get(
        `/assistant/conversation/${conversationId}`
      );

    return response.data;
  };