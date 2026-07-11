type Pillar = "physical" | "mental" | "confidence" | "spiritual" | "growth";

interface Habit {
    id: string;
    name: string;
    pillar: Pillar;
    frequency: string;
    streak: number;
}

interface CheckIn {
    id: string;
    habitId: string;
    date: string;
    completed: boolean;
}

interface Mood {
    id: string;
    userId: string;
    date: string;
    moodEmoji: string;
    note: string;
}

interface User {
    id: string;   
    email: string;
    name: string;
}

interface ChatMessage {
    id: string;
    userId: string;
    sender: "user" | "coach";
    content: string;
    createdAt: string;
}

interface GlowScore {
    physical: number;
    mental: number;
    confidence: number;
    spiritual: number;
    growth: number;
    overall: number;
}

export type { Pillar, Habit, CheckIn, Mood, User, ChatMessage, GlowScore}