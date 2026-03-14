import { ChatProvider } from "./context/ChatContext";
import { ChatLayout } from "./components/ChatLayout";

function App() {
  return (
    <ChatProvider>
      <div className="appShell flex items-stretch">
        <ChatLayout />
      </div>
    </ChatProvider>
  );
}

export default App;

