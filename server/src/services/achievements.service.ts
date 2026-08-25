// server/src/services/achievements.service.ts
import { prisma } from "../lib/prisma.js";
import { createNotification } from "./notification.service.js";

// Unlocks an achievement for a user if they don't already have it. Safe to call repeatedly.
async function unlock(userId: string, key: string) {
  const achievement = await prisma.achievement.findUnique({ where: { key } });
  if (!achievement) return;

  // Check if this achievement was already unlocked BEFORE we upsert, so we only
  // send a notification on a genuinely new unlock, not on repeat calls.
  const existing = await prisma.userAchievement.findUnique({
    where: { userId_achievementId: { userId, achievementId: achievement.id } },
  });

  await prisma.userAchievement.upsert({
    where: { userId_achievementId: { userId, achievementId: achievement.id } },
    update: {},
    create: { userId, achievementId: achievement.id },
  });

  if (!existing) {
    await createNotification(
      userId,
      "achievement",
      `You unlocked "${achievement.name}"! ${achievement.emoji}`
    );
  }
}

// Call this after a check-in — checks streak-based achievements.
export async function checkStreakAchievements(userId: string, currentStreak: number) {
  if (currentStreak >= 3) await unlock(userId, "streak_3");
  if (currentStreak >= 7) await unlock(userId, "streak_7");
  if (currentStreak >= 30) await unlock(userId, "streak_30");
}

// Call this after XP/level changes.
export async function checkLevelAchievements(userId: string, level: number) {
  if (level >= 5) await unlock(userId, "level_5");
  if (level >= 10) await unlock(userId, "level_10");
}

// Call this when a habit is first created.
export async function checkFirstHabit(userId: string) {
  const count = await prisma.habit.count({ where: { userId } });
  if (count >= 1) await unlock(userId, "first_habit");
}

// Call this when a journal/mood entry is first created.
export async function checkFirstJournalEntry(userId: string) {
  const count = await prisma.mood.count({ where: { userId } });
  if (count >= 1) await unlock(userId, "first_journal_entry");
}
