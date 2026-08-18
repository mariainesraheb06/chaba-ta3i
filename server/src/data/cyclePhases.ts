// server/src/data/cyclePhases.ts
// Reference data describing the 4 typical phases of a menstrual cycle.
// These are general educational descriptions, not medical advice — every
// body is different, and this is meant to be a gentle, supportive guide,
// not a diagnostic tool.

export interface CyclePhaseInfo {
  name: string;
  dayRange: string;
  mood: string;
  energy: string;
  symptoms: string[];
  recommendedFoods: string[];
  recommendedWorkouts: string[];
  selfCare: string[];
}

export const cyclePhases: Record<string, CyclePhaseInfo> = {
  menstrual: {
    name: "Menstrual Phase",
    dayRange: "Day 1-5",
    mood: "May feel more introspective or low-energy — this is a natural time to rest.",
    energy: "Lower than usual",
    symptoms: ["Cramps", "Fatigue", "Bloating", "Mood changes"],
    recommendedFoods: ["Iron-rich foods (spinach, lentils)", "Warm soups", "Herbal tea"],
    recommendedWorkouts: ["Gentle yoga", "Walking", "Stretching"],
    selfCare: ["Extra rest", "Heating pad for cramps", "Journaling"],
  },
  follicular: {
    name: "Follicular Phase",
    dayRange: "Day 6-13",
    mood: "Energy and mood often start rising — a good time for new starts.",
    energy: "Increasing",
    symptoms: ["Generally fewer symptoms", "Rising energy"],
    recommendedFoods: ["Fresh fruits", "Light proteins", "Fermented foods"],
    recommendedWorkouts: ["Cardio", "Strength training", "Dance"],
    selfCare: ["Try something new", "Plan ahead", "Socialize"],
  },
  ovulation: {
    name: "Ovulation Phase",
    dayRange: "Day 14-16",
    mood: "Often the most energetic and confident phase of the cycle.",
    energy: "Peak energy",
    symptoms: ["Mild cramping (some people)", "Increased libido", "Higher body temperature"],
    recommendedFoods: ["Antioxidant-rich foods (berries)", "Leafy greens", "Plenty of water"],
    recommendedWorkouts: ["High-intensity workouts", "Group classes", "Outdoor activities"],
    selfCare: ["Social plans", "Confidence-boosting activities"],
  },
  luteal: {
    name: "Luteal Phase",
    dayRange: "Day 17-28",
    mood: "Energy may dip toward the end; some experience PMS-related mood shifts.",
    energy: "Gradually decreasing",
    symptoms: ["Bloating", "Breast tenderness", "Mood swings", "Cravings"],
    recommendedFoods: ["Complex carbs", "Magnesium-rich foods (dark chocolate, nuts)", "Reduce caffeine"],
    recommendedWorkouts: ["Moderate cardio", "Pilates", "Gentle strength training"],
    selfCare: ["Extra sleep", "Reduce stress", "Comfort activities"],
  },
};