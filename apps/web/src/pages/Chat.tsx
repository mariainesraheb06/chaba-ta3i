// apps/web/src/pages/Chat.tsx
import { useEffect, useState } from "react";
import { api } from "../lib/api";

interface ChatMessage {
  id: string;
  sender: "user" | "coach";
  content: string;
}

function Chat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    async function fetchHistory() {
      try {
        const data = await api.getChatHistory();
        setMessages(data);
      } catch (err) {
        console.log("Failed to load chat history:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchHistory();
  }, []);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (input.trim() === "" || sending) return;

    const userText = input;
    setInput("");
    setSending(true);

    // Show the user's message immediately, before waiting for Chaba's reply.
    setMessages((prev) => [...prev, { id: Date.now().toString(), sender: "user", content: userText }]);

    try {
      const result = await api.sendChatMessage(userText);
      setMessages((prev) => [...prev, { id: result.id, sender: "coach", content: result.reply }]);
    } catch (err) {
      console.log("Failed to send message:", err);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="max-w-xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-pink-600 mb-4">Chat with Chaba</h2>

      {loading ? (
        <p className="text-gray-400">Loading conversation...</p>
      ) : (
        <div className="mb-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`max-w-[75%] p-3 rounded-lg mb-2 ${
                msg.sender === "user" ? "bg-pink-600 text-white ml-auto" : "bg-gray-100 text-gray-800"
              }`}
            >
              {msg.content}
            </div>
          ))}
          {sending && <p className="text-gray-400 text-sm">Chaba is typing...</p>}
        </div>
      )}

      <form onSubmit={handleSend} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 border rounded-lg p-2"
        />
        <button type="submit" disabled={sending} className="bg-pink-600 text-white px-4 py-2 rounded-lg">
          Send
        </button>
      </form>
    </div>
  );
}

export default Chat;