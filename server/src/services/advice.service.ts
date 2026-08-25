// server/src/services/advice.service.ts
import { prisma } from "../lib/prisma.js";
import { adviceList, type Advice } from "../data/adviceList.js";
import { getCycleStatus } from "./cycle.service.js";

export async function getDailyAdvice(userId: string): Promise<Advice> {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw new Error("User not found");

  // Gather relevant category tags based on the user's actual current state.
  const relevantCategories: Advice["category"][] = ["general"];

  // Most recent mood entry, if any.
  const recentMood = await prisma.mood.findFirst({
    where: { userId },
    orderBy: { date: "desc" },
  });

  if (recentMood) {
    const lowMoods = ["😞", "😐"];
    const highMoods = ["😄", "🤩"];
    if (lowMoods.includes(recentMood.moodEmoji)) relevantCategories.push("mood_low");
    if (highMoods.includes(recentMood.moodEmoji)) relevantCategories.push("mood_high");
  }

  if (user.currentStreak === 0) {
    relevantCategories.push("streak_broken");
  } else if (user.currentStreak >= 5) {
    relevantCategories.push("streak_strong");
  }

  // Cycle phase, if the user has logged any period data.
  try {
    const cycleStatus = await getCycleStatus(userId);
    if (cycleStatus?.currentPhase === "menstrual") relevantCategories.push("cycle_menstrual");
    if (cycleStatus?.currentPhase === "luteal") relevantCategories.push("cycle_luteal");
  } catch {
    // If cycle data isn't available, just skip this signal — not a hard failure.
  }

  // Filter the pool down to matching advice, falling back to general if nothing else matches.
  const matching = adviceList.filter((a) => relevantCategories.includes(a.category));
  const pool = matching.length > 0 ? matching : adviceList.filter((a) => a.category === "general");

  // Pick deterministically based on the day of year, so it's stable all day
  // but still varies day to day, without needing to store "last shown" state yet.
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24)
  );
  const index = dayOfYear % pool.length;

  return pool[index];
}