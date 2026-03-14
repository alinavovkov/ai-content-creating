# Backend API Contract for Auth

The frontend expects the backend to manage authentication (email/password and Google OAuth) and sessions. The frontend does **not** store any tokens directly; it relies on session cookies or similar.

## POST `/api/auth/login` – email login

- **Request body** (`application/json`):

```json
{
  "email": "user@example.com",
  "password": "plain-text-or-hashed-on-transport"
}
```

- **Successful response** (`200`):

```json
{
  "user": {
    "id": "user_123",
    "email": "user@example.com",
    "name": "Jane Doe",
    "avatarUrl": "https://example.com/avatar.png"
  }
}
```

- **Error response** (`4xx`):

```json
{
  "error": "Invalid email or password"
}
```

The backend should create/maintain the user session (e.g. via HTTP-only cookies) on successful login.

## POST `/api/auth/logout` – logout current session

- **Request body**: none.
- **Successful response** (`200`):

```json
{
  "ok": true
}
```

The backend should clear the user session (cookies or tokens).

## GET `/api/auth/me` – get current user

- **Successful response when authenticated** (`200`):

```json
{
  "user": {
    "id": "user_123",
    "email": "user@example.com",
    "name": "Jane Doe",
    "avatarUrl": "https://example.com/avatar.png"
  }
}
```

- **Response when not authenticated** (`200` or `401`):

```json
{
  "user": null
}
```

or

```json
{
  "error": "unauthenticated"
}
```

The frontend will treat either shape as \"not logged in\".

## GET `/api/auth/google` – start Google OAuth

- When the frontend navigates to `/api/auth/google`, the backend should:
  - Redirect the user to Google for OAuth authentication.
  - Handle the callback from Google.
  - On success, create/restore a session for the user.
  - Finally, redirect back to the frontend (e.g. `/`) where `/api/auth/me` will now return the logged-in user.

The exact Google OAuth configuration is up to the backend. The only requirement from the frontend is that, after the redirect back, calling `/api/auth/me` returns `{ \"user\": { ... } }` for an authenticated user.

