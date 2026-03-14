import { useEffect, useRef } from "react";
import { useChat } from "../context/ChatContext";
import { MessageBubble } from "./MessageBubble";

export function ChatWindow() {
  const { activeConversation } = useChat();
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [activeConversation]);

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 overflow-y-auto px-4 py-4" ref={scrollRef}>
        {!activeConversation || activeConversation.messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center textMuted">
            <h2 className="text-xl font-semibold mb-2">
              Start a conversation
            </h2>
            <p className="text-sm max-w-md">
              Ask anything, and the AI assistant will respond. Your chats are
              stored locally in this browser.
            </p>
          </div>
        ) : (
          <div className="space-y-3 max-w-2xl mx-auto">
            {activeConversation.messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

