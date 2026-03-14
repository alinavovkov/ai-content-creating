export type Role = "user" | "assistant" | "system";

export interface ChatMessage {
  id: string;
  role: Role;
  content: string;
  createdAt: string;
  error?: string;
}

export interface Conversation {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messages: ChatMessage[];
}

export interface ChatRequest {
  conversationId: string | null;
  messages: { role: Role; content: string }[];
  options?: {
    temperature?: number;
    maxTokens?: number;
    model?: string;
  };
}

export interface ChatResponse {
  conversationId: string;
  reply: {
    id: string;
    role: "assistant";
    content: string;
    createdAt: string;
  };
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
  error?: string;
}

