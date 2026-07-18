// apps/web/src/pages/Chat.tsx
import { useState } from "react";

interface ChatMessage {
  id: string;
  sender: "user" | "coach";
  content: string;
}

function Chat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: "1", sender: "coach", content: "Hey! I'm Chaba, your glow-up coach. How are you feeling today?" },
  ]);
  const [input, setInput] = useState("");

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (input.trim() === "") return;

    const userMessage: ChatMessage = { id: Date.now().toString(), sender: "user", content: input };

    // Static canned reply for now — real AI wiring happens in Phase 4 (Day 22+)
    const canned: ChatMessage = {
      id: (Date.now() + 1).toString(),
      sender: "coach",
      content: "That's great to hear! Keep going, you're doing amazing 🌸",
    };

    setMessages([...messages, userMessage, canned]);
    setInput("");
  }

  return (
    <div className="max-w-xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-pink-600 mb-4">Chat with Chaba</h2>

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
      </div>

      <form onSubmit={handleSend} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 border rounded-lg p-2"
        />
        <button type="submit" className="bg-pink-600 text-white px-4 py-2 rounded-lg">
          Send
        </button>
      </form>
    </div>
  );
}

export default Chat;