import HabitCard from "./components/HabitCard";

function App() {
  return (
    <div>
      <h1>
        Chaba Ta3i 🌸
      </h1>
      <p>
        Your glow-up journey starts here .
      </p>
      <HabitCard name="Drink 8 glasses of water" pillar="physical"/>
      <HabitCard name="Journal before bed" pillar="mental" />
      <HabitCard name="Pray on time" pillar="spiritual" />
    </div>
  );
}

export default App;