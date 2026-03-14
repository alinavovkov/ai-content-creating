import { useChat } from "../context/ChatContext";

export function ConversationList() {
  const {
    conversations,
    activeConversationId,
    newConversation,
    selectConversation,
    deleteConversation,
    renameConversation,
  } = useChat();

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <button
        onClick={newConversation}
        className="btnSecondary m-3 mb-2 inline-flex items-center justify-center rounded-md px-3 py-2 text-sm font-medium"
      >
        New chat
      </button>

      <div className="px-3 pb-2 text-[11px] uppercase tracking-wide textMuted">
        Conversations
      </div>

      <div className="flex-1 overflow-y-auto px-2 pb-3 space-y-1">
        {conversations.length === 0 && (
          <div className="text-xs textMuted px-2">
            No conversations yet. Start a new chat.
          </div>
        )}
        {conversations.map((conv) => {
          const isActive = conv.id === activeConversationId;
          return (
            <div
              key={conv.id}
              className={`group flex items-center gap-2 rounded-md px-2 py-2 text-sm cursor-pointer ${
                isActive
                  ? "surfaceElevated"
                  : "hover:opacity-95"
              }`}
              onClick={() => selectConversation(conv.id)}
            >
              <input
                className={`flex-1 bg-transparent border-none text-sm focus:outline-none focus:ring-0 ${
                  isActive ? "" : ""
                }`}
                value={conv.title}
                onChange={(e) => renameConversation(conv.id, e.target.value)}
                onClick={(e) => e.stopPropagation()}
              />
              <button
                className="opacity-0 group-hover:opacity-100 textMuted hover:text-red-400 text-xs px-1"
                onClick={(e) => {
                  e.stopPropagation();
                  deleteConversation(conv.id);
                }}
                aria-label="Delete conversation"
              >
                ✕
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

