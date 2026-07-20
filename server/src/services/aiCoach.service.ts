// server/src/services/aiCoach.service.ts
import OpenAI from "openai";
import { prisma } from "../lib/prisma.js";

const groq = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

// This builds Chaba's personality + boundaries. Keeping it in one place means
// you can tune her tone without touching the route logic.
const SYSTEM_PROMPT = `You are Chaba, a warm, supportive AI habit coach inside the Chaba Ta3i app.
Your role is to help the user with her glow-up journey across 5 pillars: physical, mental, confidence, spiritual, and growth.

Guidelines:
- Be warm, encouraging, and non-judgmental — never preachy or clinical.
- Use the user's real habit and mood data (provided below) to give specific, personalized advice, not generic tips.
- Keep replies concise (2-4 sentences) unless the user asks for more detail.
- You are not a therapist — for serious mental health concerns, gently suggest she talk to a real professional or trusted person.
- Celebrate progress, however small.`;

// Pulls the user's real recent habits and moods to give the AI actual context.
async function getUserContext(userId: string): Promise<string> {
  const habits = await prisma.habit.findMany({ where: { userId } });
  const recentMoods = await prisma.mood.findMany({
    where: { userId },
    orderBy: { date: "desc" },
    take: 5,
  });

  const habitList = habits.map((h) => `- ${h.name} (${h.pillar})`).join("\n") || "No habits logged yet.";
  const moodList = recentMoods.map((m) => `- ${m.moodEmoji}: ${m.note}`).join("\n") || "No mood entries yet.";

  return `User's current habits:\n${habitList}\n\nRecent mood entries:\n${moodList}`;
}

// The main function the chat route will call.
export async function getChaCoachReply(userId: string, userMessage: string): Promise<string> {
  const context = await getUserContext(userId);

  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      { role: "system", content: `${SYSTEM_PROMPT}\n\n${context}` },
      { role: "user", content: userMessage },
    ],
  });

  return response.choices[0].message.content || "Sorry, I couldn't think of a reply just now.";
}