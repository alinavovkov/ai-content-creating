export interface User {
  id: string;
  email: string;
  name?: string;
  avatarUrl?: string;
}

export interface LoginResponse {
  user: User;
}

export interface MeResponse {
  user: User | null;
  error?: string;
}

