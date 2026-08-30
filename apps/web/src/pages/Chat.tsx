// apps/web/src/pages/Chat.tsx
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { api } from "../lib/api";
import GlassCard from "../components/GlassCard";
import NeonButton from "../components/NeonButton";
import GlowOrb from "../components/GlowOrb";
import SlideUp from "../components/SlideUp";

interface ChatMessage {
  id: string;
  sender: "user" | "coach";
  content: string;
}

const quickPrompts = [
  "Help me plan my day ✨",
  "I'm feeling unmotivated",
  "Give me a self-care challenge",
  "Help me reflect on today",
];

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

  async function sendMessage(text: string) {
    if (text.trim() === "" || sending) return;

    setInput("");
    setSending(true);

    setMessages((prev) => [...prev, { id: Date.now().toString(), sender: "user", content: text }]);

    try {
      const result = await api.sendChatMessage(text);
      setMessages((prev) => [...prev, { id: result.id, sender: "coach", content: result.reply }]);
    } catch (err) {
      console.log("Failed to send message:", err);
    } finally {
      setSending(false);
    }
  }

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  return (
    <SlideUp>
      <div className="max-w-xl mx-auto mt-8 p-6">
        <div className="flex flex-col items-center mb-4">
          <GlowOrb size={72} className="mb-2" />
          <h2 className="text-xl font-bold font-display text-petal-200">Chaba</h2>
          <p className="text-xs text-gray-500">your glow-up companion</p>
        </div>

        <GlassCard>
          {loading ? (
            <p className="text-gray-400">Loading conversation...</p>
          ) : (
            <div className="mb-4 max-h-96 overflow-y-auto">
              {messages.length === 0 && (
                <div className="text-center py-6">
                  <p className="text-gray-300 mb-4">Hey girlie ✨ Ready to work on your glow today?</p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {quickPrompts.map((p) => (
                      <button
                        key={p}
                        onClick={() => sendMessage(p)}
                        className="text-xs bg-white/5 border border-white/10 text-gray-300 px-3 py-1.5 rounded-full hover:border-petal-400/40 hover:text-petal-200 transition"
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`max-w-[75%] p-3 rounded-lg mb-2 ${
                    msg.sender === "user"
                      ? "bg-linear-to-r from-petal-600 to-magenta text-white ml-auto"
                      : "bg-white/5 border border-white/10 text-gray-200"
                  }`}
                >
                  {msg.content}
                </motion.div>
              ))}

              {sending && (
                <div className="flex items-center gap-1 text-gray-500 text-sm">
                  <span className="animate-pulse">Chaba is typing</span>
                  <span className="animate-pulse">...</span>
                </div>
              )}
            </div>
          )}

          <form onSubmit={handleSend} className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 border border-white/10 rounded-lg p-2 bg-white/5 text-gray-200 placeholder:text-gray-500 focus:outline-none focus:ring-1 focus:ring-petal-400/50"
            />
            <NeonButton type="submit" disabled={sending}>
              Send
            </NeonButton>
          </form>
        </GlassCard>
      </div>
    </SlideUp>
  );
}

export default Chat;