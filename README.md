## AI Chat Frontend

This is a Vite + React + TypeScript frontend for an AI chat application. It talks to a separate backend that holds the AI provider API key and exposes a simple `/api/chat` endpoint.

### Running the app

- Install dependencies:
  - `npm install`
- Start the dev server:
  - `npm run dev`
- Open `http://localhost:5173` in your browser.

### Backend expectations

The frontend expects a `POST /api/chat` endpoint as described in `BACKEND_SPEC.md`. Share that file with your backend developers so they can implement the contract.
