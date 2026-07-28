// server/src/services/gamification.service.ts
import { prisma } from "../lib/prisma.js";
import { checkStreakAchievements, checkLevelAchievements } from "./achievements.service.js";


const XP_PER_CHECKIN = 10;
const XP_PER_LEVEL = 100;

// Call this whenever a user completes a check-in — awards XP, updates streak, recalculates level.
export async function awardCheckInXP(userId: string) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) return;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let newStreak = user.currentStreak;

  if (user.lastCheckInDate) {
    const lastDate = new Date(user.lastCheckInDate);
    lastDate.setHours(0, 0, 0, 0);

    const diffDays = Math.round((today.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      // Checked in yesterday too — streak continues.
      newStreak = user.currentStreak + 1;
    } else if (diffDays === 0) {
      // Already checked in today — don't double-count the streak, just keep it as is.
      newStreak = user.currentStreak;
    } else {
      // Missed a day (or more) — streak resets to 1 (today counts as day 1 of a new streak).
      newStreak = 1;
    }
  } else {
    // First ever check-in.
    newStreak = 1;
  }

  const newXP = user.xp + XP_PER_CHECKIN;
  const newLevel = Math.floor(newXP / XP_PER_LEVEL) + 1;
  const newLongestStreak = Math.max(user.longestStreak, newStreak);

  await prisma.user.update({
    where: { id: userId },
    data: {
      xp: newXP,
      level: newLevel,
      currentStreak: newStreak,
      longestStreak: newLongestStreak,
      lastCheckInDate: today,
    },
  });
  await checkStreakAchievements(userId, newStreak);
await checkLevelAchievements(userId, newLevel);
}