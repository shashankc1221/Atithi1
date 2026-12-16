import {
  User,
  Sparkles,
} from "lucide-react";

function ChatMessage({
  message,
}) {
  const isUser =
    message.role ===
    "user";

  return (
    <div
      className={
        isUser
          ? "flex justify-end"
          : "flex justify-start"
      }
    >
      <div
        className={
          isUser
            ? "flex max-w-[85%] flex-row-reverse items-start gap-3 sm:max-w-[75%]"
            : "flex max-w-[90%] items-start gap-3 sm:max-w-[80%]"
        }
      >

        {/* AVATAR */}

        <div
          className={
            isUser
              ? "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-900 text-white"
              : "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white"
          }
        >
          {isUser ? (
            <User size={17} />
          ) : (
            <Sparkles size={17} />
          )}
        </div>

        {/* MESSAGE */}

        <div
          className={
            isUser
              ? "rounded-2xl rounded-tr-md bg-gray-900 px-4 py-3 text-sm leading-6 text-white"
              : "rounded-2xl rounded-tl-md border border-gray-200 bg-white px-4 py-3 text-sm leading-6 text-gray-700 shadow-sm"
          }
        >
          <p className="whitespace-pre-wrap">
            {message.content}
          </p>
        </div>

      </div>
    </div>
  );
}

export default ChatMessage;