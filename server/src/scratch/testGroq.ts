// server/src/scratch/testClaude.ts
// Standalone test script for Groq's free API (OpenAI-compatible).
import "dotenv/config";
import OpenAI from "openai";

// Groq's API speaks the same "shape" as OpenAI's, so we use the OpenAI
// package but point it at Groq's servers instead.
const groq = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

async function testGroq() {
  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      { role: "user", content: "Say hello as if you're a warm, supportive habit coach named Chaba." },
    ],
  });

  console.log("Chaba says:", response.choices[0].message.content);
}

testGroq();