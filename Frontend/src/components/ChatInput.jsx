import {
  useState,
} from "react";

import {
  Send,
} from "lucide-react";

function ChatInput({
  onSend,
  loading = false,
}) {
  const [message, setMessage] =
    useState("");

  const handleSubmit =
    async (
      event
    ) => {
      event.preventDefault();

      const trimmed =
        message.trim();

      if (
        !trimmed ||
        loading
      ) {
        return;
      }

      await onSend(
        trimmed
      );

      setMessage("");
    };

  const handleKeyDown =
    (event) => {
      if (
        event.key ===
          "Enter" &&
        !event.shiftKey
      ) {
        event.preventDefault();

        handleSubmit(event);
      }
    };

  return (
    <form
      onSubmit={
        handleSubmit
      }
      className="border-t border-gray-200 bg-white p-4"
    >

      <div className="mx-auto flex max-w-4xl items-end gap-3">

        <textarea
          value={message}
          onChange={(event) =>
            setMessage(
              event.target.value
            )
          }
          onKeyDown={
            handleKeyDown
          }
          disabled={loading}
          rows={1}
          maxLength={2000}
          placeholder="Ask Atithi about your trip..."
          className="max-h-32 min-h-[48px] flex-1 resize-none rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-100 disabled:opacity-50"
        />

        <button
          type="submit"
          disabled={
            !message.trim() ||
            loading
          }
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Send size={18} />
        </button>

      </div>

      <div className="mx-auto mt-2 flex max-w-4xl justify-between px-1">

        <p className="text-[11px] text-gray-400">
          Atithi uses your verified destination guide.
        </p>

        <p className="text-[11px] text-gray-400">
          {message.length}/2000
        </p>

      </div>

    </form>
  );
}

export default ChatInput;