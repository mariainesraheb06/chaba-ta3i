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


import type { GlowScore } from "./types";