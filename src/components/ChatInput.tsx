import { FormEvent, useState } from "react";
import { useChat } from "../context/ChatContext";

export function ChatInput() {
  const { sendMessage, isSending, newConversation, activeConversation } =
    useChat();
  const [value, setValue] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;
    await sendMessage(trimmed);
    setValue("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border-t borderDefault surface backdrop-blur px-3 py-2"
    >
      <div className="max-w-2xl mx-auto flex flex-col gap-2">
        <div className="flex items-center justify-between text-[11px] textMuted">
          <span>
            {activeConversation
              ? activeConversation.title || "Conversation"
              : "No active conversation"}
          </span>
          <button
            type="button"
            onClick={newConversation}
            className="btnSecondary px-2 py-1 rounded-md text-[11px]"
          >
            New chat
          </button>
        </div>
        <div className="flex items-end gap-2">
          <textarea
            value={value}
            onChange={(e) => setValue(e.target.value)}
            rows={1}
            placeholder="Send a message..."
            className="inputDark focusRing flex-1 resize-none rounded-md px-3 py-2 text-sm placeholder:textMuted"
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                if (!isSending) {
                  void handleSubmit(e as unknown as FormEvent);
                }
              }
            }}
          />
          <button
            type="submit"
            disabled={isSending}
            className="btnPrimary inline-flex items-center justify-center rounded-md px-3 py-2 text-sm font-medium disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSending ? "Sending..." : "Send"}
          </button>
        </div>
        <div className="text-[10px] textMuted">
          Press Enter to send, Shift+Enter for a new line.
        </div>
      </div>
    </form>
  );
}

