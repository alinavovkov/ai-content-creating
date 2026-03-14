import { useState } from "react";
import { ConversationList } from "./ConversationList";
import { ChatWindow } from "./ChatWindow";
import { ChatInput } from "./ChatInput";
import { useChat } from "../context/ChatContext";
import { useAuth } from "../context/AuthContext";
import { LoginForm } from "./Auth/LoginForm";

export function ChatLayout() {
  const { error } = useChat();
  const { user, isLoading, logout } = useAuth();
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <div className="relative flex flex-1">
      <aside className="hidden md:flex md:flex-col w-64 border-r borderDefault surface">
        <div className="p-4 border-b borderDefault">
          <h1 className="text-lg font-semibold tracking-tight">
            AI Chat Assistant
          </h1>
          <p className="text-xs textMuted">
            Multi-conversation AI-powered chat.
          </p>
        </div>
        <ConversationList />
      </aside>

      <main className="flex-1 flex flex-col">
        <header className="flex items-center justify-between border-b borderDefault surface px-4 py-2">
          <div className="flex items-center gap-2 text-xs textMuted">
            <span className="hidden sm:inline">Status:</span>
            {isLoading ? (
              <span>Checking session...</span>
            ) : user ? (
              <span>Signed in as {user.email}</span>
            ) : (
              <span>Not signed in</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {user ? (
              <button
                type="button"
                onClick={() => {
                  void logout();
                }}
                className="btnSecondary rounded-md px-3 py-1 text-xs"
              >
                Log out
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setIsLoginOpen(true)}
                className="btnSecondary rounded-md px-3 py-1 text-xs"
              >
                Log in
              </button>
            )}
          </div>
        </header>

        {error && (
          <div className="bg-red-500/10 border-b border-red-500/40 text-red-100 text-sm px-4 py-2">
            {error}
          </div>
        )}
        <ChatWindow />
        <ChatInput />
      </main>

      {isLoginOpen && <LoginForm onClose={() => setIsLoginOpen(false)} />}
    </div>
  );
}

