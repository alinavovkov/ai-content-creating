import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { sendChatMessage } from "../api/client";
import type { ChatMessage, Conversation, Role } from "../types/chat";

interface ChatContextValue {
  conversations: Conversation[];
  activeConversationId: string | null;
  isSending: boolean;
  error: string | null;
  activeConversation: Conversation | null;
  newConversation: () => void;
  selectConversation: (id: string) => void;
  deleteConversation: (id: string) => void;
  renameConversation: (id: string, title: string) => void;
  sendMessage: (content: string) => Promise<void>;
}

const ChatContext = createContext<ChatContextValue | undefined>(undefined);

const STORAGE_KEY = "ai-chat-conversations";
const ACTIVE_ID_KEY = "ai-chat-active-conversation-id";

function generateId(prefix: string): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}_${Date.now()}`;
}

function loadFromStorage(): {
  conversations: Conversation[];
  activeConversationId: string | null;
} {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const activeId = window.localStorage.getItem(ACTIVE_ID_KEY);
    if (!raw) {
      return { conversations: [], activeConversationId: null };
    }
    const conversations = JSON.parse(raw) as Conversation[];
    return { conversations, activeConversationId: activeId };
  } catch {
    return { conversations: [], activeConversationId: null };
  }
}

function saveToStorage(conversations: Conversation[], activeId: string | null) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
    if (activeId) {
      window.localStorage.setItem(ACTIVE_ID_KEY, activeId);
    } else {
      window.localStorage.removeItem(ACTIVE_ID_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

export function ChatProvider({ children }: { children: ReactNode }) {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversationId, setActiveConversationId] = useState<
    string | null
  >(null);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const { conversations: stored, activeConversationId: storedActiveId } =
      loadFromStorage();
    setConversations(stored);
    setActiveConversationId(storedActiveId);
  }, []);

  useEffect(() => {
    saveToStorage(conversations, activeConversationId);
  }, [conversations, activeConversationId]);

  const activeConversation = useMemo(
    () =>
      conversations.find((c) => c.id === activeConversationId) ?? null,
    [conversations, activeConversationId]
  );

  const newConversation = useCallback(() => {
    const now = new Date().toISOString();
    const id = generateId("conv");
    const conversation: Conversation = {
      id,
      title: "New chat",
      createdAt: now,
      updatedAt: now,
      messages: [],
    };
    setConversations((prev) => [conversation, ...prev]);
    setActiveConversationId(id);
    setError(null);
  }, []);

  const selectConversation = useCallback((id: string) => {
    setActiveConversationId(id);
    setError(null);
  }, []);

  const deleteConversation = useCallback(
    (id: string) => {
      setConversations((prev) => prev.filter((c) => c.id !== id));
      setActiveConversationId((current) => {
        if (current !== id) return current;
        const remaining = conversations.filter((c) => c.id !== id);
        return remaining[0]?.id ?? null;
      });
    },
    [conversations]
  );

  const renameConversation = useCallback(
    (id: string, title: string) => {
      setConversations((prev) =>
        prev.map((c) =>
          c.id === id ? { ...c, title, updatedAt: new Date().toISOString() } : c
        )
      );
    },
    []
  );

  const ensureConversation = useCallback(() => {
    if (activeConversationId) {
      return activeConversationId;
    }
    const now = new Date().toISOString();
    const id = generateId("conv");
    const conversation: Conversation = {
      id,
      title: "New chat",
      createdAt: now,
      updatedAt: now,
      messages: [],
    };
    setConversations((prev) => [conversation, ...prev]);
    setActiveConversationId(id);
    return id;
  }, [activeConversationId]);

  const sendMessage = useCallback(
    async (content: string) => {
      const trimmed = content.trim();
      if (!trimmed) return;
      if (isSending) return;

      setError(null);
      setIsSending(true);

      const now = new Date().toISOString();
      const convId = ensureConversation();

      const userMessage: ChatMessage = {
        id: generateId("msg"),
        role: "user",
        content: trimmed,
        createdAt: now,
      };

      setConversations((prev) =>
        prev.map((c) =>
          c.id === convId
            ? {
                ...c,
                messages: [...c.messages, userMessage],
                updatedAt: now,
                title:
                  c.messages.length === 0 && c.title === "New chat"
                    ? trimmed.slice(0, 40)
                    : c.title,
              }
            : c
        )
      );

      try {
        const conversation =
          conversations.find((c) => c.id === convId) ??
          ({
            id: convId,
            title: "New chat",
            createdAt: now,
            updatedAt: now,
            messages: [],
          } as Conversation);

        const messagesForApi = [...conversation.messages, userMessage].map(
          (m) => ({
            role: m.role as Role,
            content: m.content,
          })
        );

        const response = await sendChatMessage({
          conversationId: conversation.id,
          messages: messagesForApi,
        });

        const assistantMessage: ChatMessage = {
          id: response.reply.id,
          role: "assistant",
          content: response.reply.content,
          createdAt: response.reply.createdAt,
        };

        setConversations((prev) =>
          prev.map((c) =>
            c.id === convId
              ? {
                  ...c,
                  id: response.conversationId,
                  messages: [...c.messages, assistantMessage],
                  updatedAt: response.reply.createdAt,
                }
              : c
          )
        );

        setActiveConversationId(response.conversationId);
      } catch (e) {
        const message =
          e instanceof Error ? e.message : "Failed to send message";
        setError(message);

        setConversations((prev) =>
          prev.map((c) =>
            c.id === convId
              ? {
                  ...c,
                  messages: c.messages.map((m, index) =>
                    index === c.messages.length - 1
                      ? { ...m, error: message }
                      : m
                  ),
                }
              : c
          )
        );
      } finally {
        setIsSending(false);
      }
    },
    [conversations, ensureConversation, isSending]
  );

  const value: ChatContextValue = {
    conversations,
    activeConversationId,
    isSending,
    error,
    activeConversation,
    newConversation,
    selectConversation,
    deleteConversation,
    renameConversation,
    sendMessage,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChat() {
  const ctx = useContext(ChatContext);
  if (!ctx) {
    throw new Error("useChat must be used within a ChatProvider");
  }
  return ctx;
}

