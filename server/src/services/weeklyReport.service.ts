// server/src/services/weeklyReport.service.ts
import { prisma } from "../lib/prisma.js";

interface PillarScore {
  pillar: string;
  completionRate: number; // 0-100
  totalCheckIns: number;
}

interface WeeklyReport {
  pillarScores: PillarScore[];
  overallGlowScore: number;
  totalCheckIns: number;
  moodCount: number;
  glowLevel: { level: number; name: string };
}

// Maps an overall Glow Score (0-100) to one of 10 named levels.
function getGlowLevel(score: number): { level: number; name: string } {
  const levels = [
    { level: 1, name: "Waking Up", min: 0 },
    { level: 2, name: "First Light", min: 10 },
    { level: 3, name: "Taking Root", min: 20 },
    { level: 4, name: "Building Momentum", min: 30 },
    { level: 5, name: "Finding Rhythm", min: 40 },
    { level: 6, name: "Steady Glow", min: 50 },
    { level: 7, name: "Radiant", min: 60 },
    { level: 8, name: "Blossoming", min: 70 },
    { level: 9, name: "Thriving", min: 80 },
    { level: 10, name: "Full Bloom", min: 90 },
  ];

  const matched = [...levels].reverse().find((l) => score >= l.min);
  return matched ? { level: matched.level, name: matched.name } : levels[0];
}

export async function getWeeklyReport(userId: string): Promise<WeeklyReport> {
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  // Get all the user's habits, along with their check-ins from the last 7 days.
  const habits = await prisma.habit.findMany({
    where: { userId },
    include: {
      checkIns: {
        where: { date: { gte: sevenDaysAgo } },
      },
    },
  });

  // Group habits by pillar so we can calculate a score per pillar.
  const pillarMap = new Map<string, { completed: number; total: number }>();

  for (const habit of habits) {
    const existing = pillarMap.get(habit.pillar) || { completed: 0, total: 0 };
    const completedCount = habit.checkIns.filter((c) => c.completed).length;

    existing.completed += completedCount;
    // "total" here is a rough target: 7 possible days per habit in the pillar.
    existing.total += 7;

    pillarMap.set(habit.pillar, existing);
  }

  const pillarScores: PillarScore[] = Array.from(pillarMap.entries()).map(([pillar, data]) => ({
    pillar,
    completionRate: data.total > 0 ? Math.round((data.completed / data.total) * 100) : 0,
    totalCheckIns: data.completed,
  }));

  // Overall Glow Score = average of all pillar completion rates (0 if no habits at all).
  const overallGlowScore =
    pillarScores.length > 0
      ? Math.round(pillarScores.reduce((sum, p) => sum + p.completionRate, 0) / pillarScores.length)
      : 0;

  const totalCheckIns = pillarScores.reduce((sum, p) => sum + p.totalCheckIns, 0);

  const moodCount = await prisma.mood.count({
    where: { userId, date: { gte: sevenDaysAgo } },
  });

  const glowLevel = getGlowLevel(overallGlowScore);

  return { pillarScores, overallGlowScore, totalCheckIns, moodCount, glowLevel };
}