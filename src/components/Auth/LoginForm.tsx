import { FormEvent, useState } from "react";
import { useAuth } from "../../context/AuthContext";

interface Props {
  onClose: () => void;
}

export function LoginForm({ onClose }: Props) {
  const { login, authError, isLoading, googleAuthUrl } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [localError, setLocalError] = useState<string | null>(null);

  const validateInputs = () => {
    if (!email || !password) {
      return "Please enter email and password.";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      return "Please enter a valid email address.";
    }
    if (password.length < 8) {
      return "Password must be at least 8 characters.";
    }
    return null;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    const validationError = validateInputs();
    if (validationError) {
      setLocalError(validationError);
      return;
    }
    try {
      await login(email, password);
      onClose();
    } catch {
      // error already set in context
    }
  };

  return (
    <div className="modalOverlay absolute inset-0 backdrop-blur flex items-center justify-center z-20">
      <div className="w-full max-w-sm rounded-xl border borderDefault surface p-6 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Sign in</h2>
          <button
            type="button"
            onClick={onClose}
            className="textMuted hover:opacity-90 text-sm"
          >
            ✕
          </button>
        </div>

        {(localError || authError) && (
          <div className="mb-3 rounded-md bg-red-500/10 border border-red-500/40 px-3 py-2 text-xs text-red-100">
            {localError || authError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="space-y-1">
            <label className="text-xs font-medium text-appWhite">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => {
                const error = validateInputs();
                if (error) setLocalError(error);
              }}
              className="inputLight focusRing w-full rounded-md px-3 py-2 text-sm placeholder:textMuted"
              placeholder="you@example.com"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-appWhite">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={() => {
                const error = validateInputs();
                if (error) setLocalError(error);
              }}
              className="inputLight focusRing w-full rounded-md px-3 py-2 text-sm placeholder:textMuted"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="btnPrimary w-full inline-flex items-center justify-center rounded-md px-3 py-2 text-sm font-medium disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isLoading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <div className="mt-4">
          <button
            type="button"
            onClick={() => {
              window.location.href = googleAuthUrl;
            }}
            className="btnSecondary w-full inline-flex items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium"
          >
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-sm bg-white">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 48 48"
                className="h-4 w-4"
              >
                <path
                  fill="#EA4335"
                  d="M24 9.5c3.54 0 6 1.54 7.38 2.83l5.4-5.4C33.64 3.78 29.3 2 24 2 14.82 2 7.09 7.98 4.24 16.26l6.72 5.22C12.39 14.86 17.74 9.5 24 9.5z"
                />
                <path
                  fill="#34A853"
                  d="M46.5 24.5c0-1.54-.14-3.02-.4-4.5H24v8.52h12.7c-.56 2.9-2.26 5.36-4.82 7.02l7.52 5.84C43.9 37.46 46.5 31.5 46.5 24.5z"
                />
                <path
                  fill="#4A90E2"
                  d="M10.96 28.48A14.5 14.5 0 0 1 9.5 24c0-1.56.27-3.06.74-4.48l-6.72-5.22A22.44 22.44 0 0 0 1.5 24c0 3.6.86 7 2.38 10l7.08-5.52z"
                />
                <path
                  fill="#FBBC05"
                  d="M24 46.5c5.9 0 10.86-1.94 14.48-5.26l-7.52-5.84C29.18 36.74 26.8 37.5 24 37.5c-6.26 0-11.6-5.36-12.78-12.48l-7.08 5.52C7.09 40.02 14.82 46.5 24 46.5z"
                />
                <path fill="none" d="M1.5 1.5h45v45h-45z" />
              </svg>
            </span>
            <span>Continue with Google</span>
          </button>
        </div>

        <p className="mt-3 text-[11px] textMuted">
          You can continue using the chat without signing in; signing in lets
          you associate your activity with an account in the future.
        </p>
      </div>
    </div>
  );
}

