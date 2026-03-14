import type { ChatMessage } from "../types/chat";

interface Props {
  message: ChatMessage;
}

export function MessageBubble({ message }: Props) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex ${
        isUser ? "justify-end" : "justify-start"
      } text-sm leading-relaxed`}
    >
      <div
        className={`max-w-[80%] rounded-2xl px-3 py-2 shadow-sm ${
          isUser
            ? "btnPrimary rounded-br-sm"
            : "surfaceElevated rounded-bl-sm"
        }`}
      >
        <div className="text-[11px] uppercase tracking-wide mb-1 opacity-70">
          {isUser ? "You" : "AI"}
        </div>
        <div className="whitespace-pre-wrap break-words">{message.content}</div>
        {message.error && (
          <div className="mt-1 text-[11px] text-red-300">
            Failed to send: {message.error}
          </div>
        )}
      </div>
    </div>
  );
}

