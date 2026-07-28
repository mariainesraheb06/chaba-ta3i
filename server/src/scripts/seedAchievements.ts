// server/src/scripts/seedAchievements.ts
import "dotenv/config";
import { prisma } from "../lib/prisma.js";

const achievements = [
  { key: "first_habit", name: "First Step", description: "Created your first habit", emoji: "🌱" },
  { key: "first_journal_entry", name: "Open Book", description: "Wrote your first journal entry", emoji: "📖" },
  { key: "streak_3", name: "Getting Started", description: "Reached a 3-day streak", emoji: "🔥" },
  { key: "streak_7", name: "One Week Strong", description: "Reached a 7-day streak", emoji: "💪" },
  { key: "streak_30", name: "Unstoppable", description: "Reached a 30-day streak", emoji: "🏆" },
  { key: "level_5", name: "Rising Star", description: "Reached Level 5", emoji: "⭐" },
  { key: "level_10", name: "Full Bloom", description: "Reached Level 10", emoji: "🌸" },
];

async function seed() {
  for (const a of achievements) {
    await prisma.achievement.upsert({
      where: { key: a.key },
      update: {},
      create: a,
    });
  }
  console.log("Achievements seeded.");
}

seed();