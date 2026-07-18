// apps/web/src/pages/Dashboard.tsx
import { useEffect, useState } from "react";
import HabitCard from "../components/HabitCard";
import AddHabitForm from "../components/AddHabitForm";
import GlowMeter from "../components/GlowMeter";
import { useHabitsStore } from "../store/useHabitsStore";

function Dashboard() {
  const habits = useHabitsStore((state) => state.habits);
  const setHabits = useHabitsStore((state) => state.setHabits);
  const addHabit = useHabitsStore((state) => state.addHabit);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchHabits() {
      try {
        const response = await fetch("http://localhost:3001/habits");
        const data = await response.json();
        setHabits(data);
      } catch (error) {
        console.log("Failed to fetch habits:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchHabits();
  }, []);

  function handleAddHabit(name: string, pillar: string) {
    addHabit({ id: Date.now().toString(), name, pillar });
  }

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-pink-600 text-center">Chaba Ta3i 🌸</h1>
      <p className="text-gray-500 text-center mb-6">Your glow-up journey starts here.</p>

      {/* Hardcoded 65 for now — real calculation comes in Phase 3 (backend) */}
      <GlowMeter score={65} />

      <AddHabitForm onAdd={handleAddHabit} />

      {loading ? (
        <p className="text-gray-400">Loading habits...</p>
      ) : (
        habits.map((habit) => (
          <HabitCard key={habit.id} name={habit.name} pillar={habit.pillar} />
        ))
      )}
    </div>
  );
}

export default Dashboard;