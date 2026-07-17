import HabitCard from "../components/HabitCard";
import AddHabitForm from "../components/AddHabitForm";
import { useState, useEffect } from "react";

interface Habit {
  id: string;
  name: string;
  pillar: string;
}

function Dashboard() {

  const [habits, setHabits] = useState<Habit[]>([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchHabits() {
      try {
        const response = await fetch("http://localhost:3001/habits");
        const data = await response.json();
        setHabits(data);
      }

      catch (error) {
        console.log("Failed to fetch habits:", error);
      }

      finally {
        setLoading(false);
      }
    }
    fetchHabits();
  }, []);

  function handleAddHabit(name: string, pillar: string) {
    const newHabit: Habit = {
      id: Date.now().toString(),
      name,
      pillar,
    };


    setHabits([...habits, newHabit]);
  }
  return (
    <div>
      <h1> Chaba Ta3i 🌸 </h1>
      <p>Your glow-up journey starts here .</p>
      <AddHabitForm onAdd={handleAddHabit}/>
      {loading ? (
        <p>Loading habits ...</p>
      ):(
        habits.map((habit)=> (
        <HabitCard key={habit.id} name={habit.name} pillar={habit.pillar} />
      ))
      )}

    </div>
  );  
}

export default Dashboard;