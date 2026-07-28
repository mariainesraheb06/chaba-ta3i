// server/src/services/achievements.service.ts
import { prisma } from "../lib/prisma.js";

async function unlock(userId: string, key: string) {
  const achievement = await prisma.achievement.findUnique({ where: { key } });
  if (!achievement) return;

  await prisma.userAchievement.upsert({
    where: { userId_achievementId: { userId, achievementId: achievement.id } },
    update: {},
    create: { userId, achievementId: achievement.id },
  });
}

export async function checkStreakAchievements(userId: string, currentStreak: number) {
  if (currentStreak >= 3) await unlock(userId, "streak_3");
  if (currentStreak >= 7) await unlock(userId, "streak_7");
  if (currentStreak >= 30) await unlock(userId, "streak_30");
}

export async function checkLevelAchievements(userId: string, level: number) {
  if (level >= 5) await unlock(userId, "level_5");
  if (level >= 10) await unlock(userId, "level_10");
}

export async function checkFirstHabit(userId: string) {
  const count = await prisma.habit.count({ where: { userId } });
  if (count >= 1) await unlock(userId, "first_habit");
}

export async function checkFirstJournalEntry(userId: string) {
  const count = await prisma.mood.count({ where: { userId } });
  if (count >= 1) await unlock(userId, "first_journal_entry");
}
