// apps/web/src/components/HabitCard.tsx
import { useState } from "react";

interface HabitCardProps {
  name: string;
  pillar: string;
}

function HabitCard({ name, pillar }: HabitCardProps) {
  const [isDone, setIsDone] = useState(false);

  function handleToggle() {
    setIsDone(!isDone);
  }

  return (
    <div
      onClick={handleToggle}
      className={`cursor-pointer rounded-xl border p-4 mb-3 shadow-sm transition-colors ${
        isDone ? "bg-green-100 border-green-300" : "bg-white border-gray-200"
      }`}
    >
      <h3 className="text-lg font-semibold text-gray-800">{name}</h3>
      <p className="text-sm text-gray-500 capitalize">Pillar: {pillar}</p>
      <p className="text-sm mt-1">{isDone ? "✅ Done today" : "⬜ Not done yet"}</p>
    </div>
  );
}

export default HabitCard;