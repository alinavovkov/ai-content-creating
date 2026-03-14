# Backend API Contract for AI Chat

The frontend expects a single chat endpoint implemented by the backend. The backend is responsible for calling the AI provider and storing any secrets (API keys).

## Endpoint

- **URL**: `POST /api/chat`
- **Content-Type**: `application/json`

## Request body

```json
{
  "conversationId": "string or null",
  "messages": [
    {
      "role": "user",
      "content": "Hello"
    }
  ],
  "options": {
    "temperature": 0.7,
    "maxTokens": 512,
    "model": "gpt-4.1-mini"
  }
}
```

- **conversationId**: Existing conversation identifier, or `null` to start a new one.
- **messages**: Full or truncated message history for this conversation, ordered oldest to newest.
  - `role`: `"user" | "assistant" | "system"`.
  - `content`: Plain text message content.
- **options** (optional): Model tuning options.

## Response body (success)

```json
{
  "conversationId": "conv_123",
  "reply": {
    "id": "msg_456",
    "role": "assistant",
    "content": "Hi! How can I help you today?",
    "createdAt": "2024-01-01T12:00:00.000Z"
  },
  "usage": {
    "promptTokens": 120,
    "completionTokens": 80,
    "totalTokens": 200
  }
}
```

- **conversationId**: Conversation identifier (reuse existing or generate new if `null` was sent).
- **reply**: The assistant message created by the AI provider.
- **usage** (optional): Token usage for cost/analytics.

## Response body (error)

```json
{
  "error": "Description of what went wrong"
}
```

- Non-2xx HTTP status codes **must** still return JSON with an `error` field.

## Notes for backend implementers

- The frontend **never** sends provider API keys. Keys must be configured on the server.
- You may choose any AI provider (OpenAI, Anthropic, etc.) as long as you return the above shape.
- You can log or persist conversations on the backend, but the frontend does **not** depend on that for now.
- CORS: Enable requests from the frontend origin during development (e.g. `http://localhost:5173`).

