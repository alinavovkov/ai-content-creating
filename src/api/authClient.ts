import type { LoginResponse, MeResponse } from "../types/auth";

const BASE_URL = "/api/auth";

async function parseJsonOrThrow(response: Response): Promise<any> {
  const text = await response.text();
  if (!text) {
    throw new Error("Empty response from server");
  }
  try {
    return JSON.parse(text);
  } catch {
    throw new Error("Invalid JSON response from server");
  }
}

export async function loginWithEmail(
  email: string,
  password: string
): Promise<LoginResponse> {
  const res = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  const data = await parseJsonOrThrow(res);

  if (!res.ok) {
    const message = data?.error || "Login failed";
    throw new Error(message);
  }

  return data as LoginResponse;
}

export async function logout(): Promise<void> {
  const res = await fetch(`${BASE_URL}/logout`, {
    method: "POST",
  });

  if (!res.ok) {
    const data = await parseJsonOrThrow(res).catch(() => null);
    const message = data?.error || "Logout failed";
    throw new Error(message);
  }
}

export async function fetchCurrentUser(): Promise<MeResponse> {
  const res = await fetch(`${BASE_URL}/me`, {
    method: "GET",
  });

  const data = await parseJsonOrThrow(res).catch(() => ({ user: null }));

  if (!res.ok) {
    return { user: null, error: data?.error ?? "unauthenticated" };
  }

  return data as MeResponse;
}

export function getGoogleAuthUrl(): string {
  return `${BASE_URL}/google`;
}

