import HabitCard from "./components/HabitCard";

const mockHabits =  [
  {id: "1", name: "Drink 8 glasses of water", pillar: "physical"},
  {id: "2", name: "Journal before bed", pillar: "mental"},
  {id: "3", name: "Pray on time", pillar: "spiritual"},
  {id: "4", name: "recite/read 20 pages of Quran ", pillar: "spiritual"},
  {id: "5", name: "Night skincare ", pillar: "physical"},


];

function App() {
  return (
    <div>
      <h1> Chaba Ta3i 🌸 </h1>
      <p>Your glow-up journey starts here .</p>
      {mockHabits.map((habit)=> (
        <HabitCard key={habit.id} name={habit.name} pillar={habit.pillar} />
      ))}
    </div>
  );  
}

export default App;