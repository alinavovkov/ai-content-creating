import type { ChatRequest, ChatResponse } from "../types/chat";

const BASE_URL = "/api";

async function parseJsonOrThrow(response: Response): Promise<any> {
  const text = await response.text();
  if (!text) {
    throw new Error("Empty response from server");
  }
  try {
    return JSON.parse(text);
  } catch (error) {
    throw new Error("Invalid JSON response from server");
  }
}

export async function sendChatMessage(
  payload: ChatRequest
): Promise<ChatResponse> {
  const res = await fetch(`${BASE_URL}/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await parseJsonOrThrow(res);

  if (!res.ok) {
    const message = data?.error || `Request failed with status ${res.status}`;
    throw new Error(message);
  }

  return data as ChatResponse;
}

