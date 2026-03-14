import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { User } from "../types/auth";
import {
  fetchCurrentUser,
  loginWithEmail,
  logout as apiLogout,
  getGoogleAuthUrl,
} from "../api/authClient";

interface AuthContextValue {
  user: User | null;
  isLoading: boolean;
  authError: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
  googleAuthUrl: string;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    void (async () => {
      try {
        const res = await fetchCurrentUser();
        if (res.user) {
          setUser(res.user);
        } else {
          setUser(null);
        }
      } catch {
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  const login = async (email: string, password: string) => {
    setAuthError(null);
    try {
      const res = await loginWithEmail(email, password);
      setUser(res.user);
    } catch (e) {
      const message =
        e instanceof Error ? e.message : "Unable to log in. Please try again.";
      setAuthError(message);
      throw e;
    }
  };

  const logout = async () => {
    setAuthError(null);
    try {
      await apiLogout();
    } catch (e) {
      const message =
        e instanceof Error
          ? e.message
          : "Unable to log out. Please try again.";
      setAuthError(message);
    } finally {
      setUser(null);
    }
  };

  const refreshUser = async () => {
    try {
      const res = await fetchCurrentUser();
      setUser(res.user ?? null);
    } catch {
      setUser(null);
    }
  };

  const googleAuthUrl = useMemo(() => getGoogleAuthUrl(), []);

  const value: AuthContextValue = {
    user,
    isLoading,
    authError,
    login,
    logout,
    refreshUser,
    googleAuthUrl,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}

