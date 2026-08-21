// server/src/services/cycle.service.ts
import { prisma } from "../lib/prisma.js";
import { cyclePhases, type CyclePhaseInfo } from "../data/cyclePhases.js";

const DEFAULT_CYCLE_LENGTH = 28;

interface CycleStatus {
  currentPhase: string;
  phaseInfo: CyclePhaseInfo;
  cycleDay: number;
  predictedNextPeriod: string;
  fertileWindowStart: string;
  fertileWindowEnd: string;
  averageCycleLength: number;
}

export async function getCycleStatus(userId: string): Promise<CycleStatus | null> {
  const logs = await prisma.cycleLog.findMany({
    where: { userId },
    orderBy: { periodStartDate: "desc" },
    take: 6,
  });

  if (logs.length === 0) {
    return null;
  }

  const mostRecent = logs[0];

  let averageCycleLength = DEFAULT_CYCLE_LENGTH;
  if (logs.length >= 2) {
    const gaps: number[] = [];
    for (let i = 0; i < logs.length - 1; i++) {
      const diffDays = Math.round(
        (logs[i].periodStartDate.getTime() - logs[i + 1].periodStartDate.getTime()) / (1000 * 60 * 60 * 24)
      );
      gaps.push(diffDays);
    }
    averageCycleLength = Math.round(gaps.reduce((sum, g) => sum + g, 0) / gaps.length);
  }

  const today = new Date();
  const daysSineStart = Math.floor(
    (today.getTime() - mostRecent.periodStartDate.getTime()) / (1000 * 60 * 60 * 24)
  );

  const cycleDay = (daysSineStart % averageCycleLength) + 1;

  const scaledDay = Math.round((cycleDay / averageCycleLength) * 28);
  let currentPhase: string;
  if (scaledDay <= 5) currentPhase = "menstrual";
  else if (scaledDay <= 13) currentPhase = "follicular";
  else if (scaledDay <= 16) currentPhase = "ovulation";
  else currentPhase = "luteal";

  const predictedNextPeriod = new Date(mostRecent.periodStartDate);
  predictedNextPeriod.setDate(predictedNextPeriod.getDate() + averageCycleLength);

  const ovulationDay = Math.round(averageCycleLength * (14 / 28));
  const fertileWindowStart = new Date(mostRecent.periodStartDate);
  fertileWindowStart.setDate(fertileWindowStart.getDate() + ovulationDay - 5);
  const fertileWindowEnd = new Date(mostRecent.periodStartDate);
  fertileWindowEnd.setDate(fertileWindowEnd.getDate() + ovulationDay + 1);

  return {
    currentPhase,
    phaseInfo: cyclePhases[currentPhase],
    cycleDay,
    predictedNextPeriod: predictedNextPeriod.toISOString().split("T")[0],
    fertileWindowStart: fertileWindowStart.toISOString().split("T")[0],
    fertileWindowEnd: fertileWindowEnd.toISOString().split("T")[0],
    averageCycleLength,
  };
}
