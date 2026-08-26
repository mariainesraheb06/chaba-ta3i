// apps/web/src/pages/Chat.tsx
import { useEffect, useState } from "react";
import { api } from "../lib/api";
import GlassCard from "../components/GlassCard";
import GradientButton from "../components/GradientButton";
import SlideUp from "../components/SlideUp";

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
    <SlideUp>
      <div className="max-w-xl mx-auto mt-8 p-6">
        <h2 className="text-2xl font-bold font-display text-petal-900 mb-4 text-center">
          Chat with Chaba 🌸
        </h2>

        <GlassCard>
          {loading ? (
            <p className="text-gray-400">Loading conversation...</p>
          ) : (
            <div className="mb-4 max-h-96 overflow-y-auto">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`max-w-[75%] p-3 rounded-lg mb-2 ${
                    msg.sender === "user"
                      ? "bg-linear-to-r from-petal-400 to-petal-900 text-white ml-auto"
                      : "bg-petal-50 text-gray-800"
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
              className="flex-1 border border-petal-200 rounded-lg p-2 bg-white/70 focus:outline-none focus:ring-2 focus:ring-petal-400"
            />
            <GradientButton type="submit" disabled={sending}>
              Send
            </GradientButton>
          </form>
        </GlassCard>
      </div>
    </SlideUp>
  );
}

export default Chat;