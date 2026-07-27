// apps/web/src/pages/Dashboard.tsx
import { useEffect, useState } from "react";
import HabitCard from "../components/HabitCard";
import AddHabitForm from "../components/AddHabitForm";
import GlowMeter from "../components/GlowMeter";
import { useHabitsStore } from "../store/useHabitsStore";
import { api } from "../lib/api";

function Dashboard() {
  const habits = useHabitsStore((state) => state.habits);
  const setHabits = useHabitsStore((state) => state.setHabits);
  const addHabit = useHabitsStore((state) => state.addHabit);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchHabits() {
      try {
        // Real backend call now, instead of json-server.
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

  async function handleAddHabit(name: string, pillar: string) {
    try {
      const newHabit = await api.createHabit(name, pillar);
      addHabit(newHabit);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add habit");
    }
  }

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-3xl font-bold font-display bg-linear-to-r from-petal-200 to-petal-900 bg-clip-text text-transparent text-center">
  Chaba Ta3i 🌸
</h1>
      <p className="text-gray-500 text-center mb-6">Your glow-up journey starts here.</p>

      <GlowMeter score={65} />

      <AddHabitForm onAdd={handleAddHabit} />

      {error && <p className="text-red-500 mb-3">{error}</p>}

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