// server/src/data/adviceList.ts
// Static advice pool, tagged by category, so the picker can match
// relevant advice to the user's current situation.

export interface Advice {
  id: string;
  text: string;
  category: "mood_low" | "mood_high" | "streak_broken" | "streak_strong" | "general" | "cycle_menstrual" | "cycle_luteal";
}

export const adviceList: Advice[] = [
  { id: "a1", text: "Drink a glass of water and take 5 deep breaths.", category: "general" },
  { id: "a2", text: "Step outside for a few minutes, even just a balcony or doorway.", category: "mood_low" },
  { id: "a3", text: "Write down one thing you're grateful for today.", category: "mood_low" },
  { id: "a4", text: "You're on a roll — keep that streak alive today!", category: "streak_strong" },
  { id: "a5", text: "Missed a day? That's okay. Today is a fresh start.", category: "streak_broken" },
  { id: "a6", text: "Celebrate today's win, however small it feels.", category: "mood_high" },
  { id: "a7", text: "Rest is productive too — don't feel guilty for slowing down.", category: "cycle_menstrual" },
  { id: "a8", text: "Cravings are normal right now — be gentle with yourself.", category: "cycle_luteal" },
  { id: "a9", text: "Call or message someone you love today.", category: "general" },
  { id: "a10", text: "Stretch for 5 minutes before bed tonight.", category: "general" },
  { id: "a11", text: "Read a few pages of something that inspires you.", category: "general" },
  { id: "a12", text: "Do your skincare routine slowly, like a ritual, not a chore.", category: "mood_low" },
  { id: "a13", text: "You don't need to be perfect today — just consistent.", category: "streak_broken" },
  { id: "a14", text: "Journal for 2 minutes about how you're really feeling.", category: "mood_low" },
  { id: "a15", text: "Take a walk, even a short one, to reset your mind.", category: "general" },
  { id: "a16", text: "Your energy might be lower right now — plan something gentle today.", category: "cycle_luteal" },
  { id: "a17", text: "Treat yourself kindly during this phase — extra rest is okay.", category: "cycle_menstrual" },
  { id: "a18", text: "Share your progress with someone — it might inspire them too.", category: "streak_strong" },
];