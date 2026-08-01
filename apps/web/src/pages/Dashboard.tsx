// apps/web/src/pages/Dashboard.tsx
import { useEffect, useState } from "react";
import HabitCard from "../components/HabitCard";
import AddHabitForm from "../components/AddHabitForm";
import GlowMeter from "../components/GlowMeter";
import { useHabitsStore } from "../store/useHabitsStore";
import { api } from "../lib/api";
import GlassCard from "../components/GlassCard";
import Skeleton from "../components/Skeleton";
import SlideUp from "../components/SlideUp";
import DailyQuoteWidget from "../components/DailyQuoteWidget";
import StreakWidget from "../components/StreakWidget";
import XPWidget from "../components/XPWidget";
import confetti from "canvas-confetti";
import AchievementToast from "../components/AchievementToast";

function Dashboard() {
  const habits = useHabitsStore((state) => state.habits);
  const setHabits = useHabitsStore((state) => state.setHabits);
  const addHabit = useHabitsStore((state) => state.addHabit);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [stats, setStats] = useState({ xp: 0, level: 1, currentStreak: 0 });
  const [newAchievement, setNewAchievement] = useState<{ name: string; description: string; emoji: string } | null>(null);

  useEffect(() => {
    async function fetchHabits() {
      try {
        const data = await api.getHabits();
        setHabits(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load habits");
      } finally {
        setLoading(false);
      }
    }
    fetchHabits();
  }, []);

  useEffect(() => {
    async function fetchStats() {
      try {
        const data = await api.getMe();
        setStats(data);
      } catch (err) {
        console.log("Failed to fetch stats:", err);
      }
    }
    fetchStats();
  }, []);

  async function handleAddHabit(name: string, pillar: string) {
    try {
      const newHabit = await api.createHabit(name, pillar);
      addHabit(newHabit);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add habit");
    }
  }

  async function handleCheckIn() {
    try {
      const prevLevel = stats.level;

      // Snapshot achievements BEFORE, so we can detect what's new after.
      const beforeAchievements = await api.getAchievements();
      const beforeKeys = new Set(beforeAchievements.map((a: any) => a.achievement.key));

      // Refresh real stats from the backend.
      const freshStats = await api.getMe();
      setStats(freshStats);

      // Celebrate a level-up with confetti.
      if (freshStats.level > prevLevel) {
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#FFC1CC", "#F98AB7", "#F95A9C", "#FF1A5D"],
        });
      }

      // Check for a newly unlocked achievement.
      const afterAchievements = await api.getAchievements();
      const newOne = afterAchievements.find((a: any) => !beforeKeys.has(a.achievement.key));
      if (newOne) {
        setNewAchievement(newOne.achievement);
      }
    } catch (err) {
      console.log("Failed to refresh stats:", err);
    }
  }

  return (
    <SlideUp>
      <AchievementToast achievement={newAchievement} onDismiss={() => setNewAchievement(null)} />

      <GlassCard className="max-w-xl mx-auto mt-8 p-6">
        <h1 className="text-3xl font-bold font-display bg-linear-to-r from-petal-200 to-petal-900 bg-clip-text text-transparent text-center">
          Chaba Ta3i 🌸
        </h1>
        <p className="text-gray-500 text-center mb-6">Your glow-up journey starts here.</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
          <DailyQuoteWidget />
          <StreakWidget streak={stats.currentStreak} />
          <XPWidget xp={stats.xp} level={stats.level} />
        </div>

        <GlowMeter score={65} />

        <AddHabitForm onAdd={handleAddHabit} />

        {error && <p className="text-red-500 mb-3">{error}</p>}

        {loading ? (
          <Skeleton className="h-20 w-full mb-2" />
        ) : (
          habits.map((habit) => (
            <HabitCard
              key={habit.id}
              id={habit.id}
              name={habit.name}
              pillar={habit.pillar}
              onCheckIn={handleCheckIn}
            />
          ))
        )}
      </GlassCard>
    </SlideUp>
  );
}

export default Dashboard;