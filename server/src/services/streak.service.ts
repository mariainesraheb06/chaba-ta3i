// server/src/services/streak.service.ts
import { prisma } from "../lib/prisma.js";

// This is the same core logic as packages/shared/streak.ts, but now it
// pulls REAL check-in rows from the database instead of a hardcoded array.
export async function calculateStreak(habitId: string): Promise<number> {
  const checkIns = await prisma.checkIn.findMany({
    where: { habitId },
    orderBy: { date: "desc" }, // most recent first
  });

  let streak = 0;

  for (const checkIn of checkIns) {
    if (checkIn.completed) {
      streak = streak + 1;
    } else {
      break;
    }
  }

  return streak;
}