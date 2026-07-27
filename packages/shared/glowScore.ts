function physicalScore(gymDays: number, waterGlasses: number, sleepHours: number) {

    const gymPoints = gymDays * 10;
    const waterPoints = waterGlasses * 5;
    const sleepPoints = sleepHours * 4;

    const total = gymPoints + waterPoints + sleepPoints;

    return Math.max(Math.min(total, 100), 0);
}

function spiritualScore(prayersCompleted: number, totalPrayers: number) {

    const percentage = (prayersCompleted / totalPrayers) * 100;

    return Math.round(percentage);
}

function overallGlowScore(physical: number, mental: number, confidence: number, spiritual: number, growth: number): number {
    const total = physical + mental + confidence + spiritual + growth;
    const average = total / 5;
    return Math.round(average);
}

const physical = physicalScore(20, 20, 20);
const spiritual = spiritualScore(4, 5);

console.log("Physical score:", physical);
console.log("Spiritual score:", spiritual);

const overall = overallGlowScore(physical, 70, 65, spiritual, 80);
console.log("Overall Glow Score:", overall);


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

  // Find the highest level whose minimum score the user has reached.
  const matched = [...levels].reverse().find((l) => score >= l.min);
  return matched ? { level: matched.level, name: matched.name } : levels[0];
}
import type { GlowScore } from "./types";