// apps/web/src/components/AddHabitForm.tsx
import { useState } from "react";
import NeonButton from "./NeonButton";

interface AddHabitFormProps {
  onAdd: (name: string, pillar: string) => void;
}

function AddHabitForm({ onAdd }: AddHabitFormProps) {
  const [name, setName] = useState("");
  const [pillar, setPillar] = useState("physical");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (name.trim() === "") return;
    onAdd(name, pillar);
    setName("");
    setPillar("physical");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap gap-2 mb-4">
      <input
        type="text"
        placeholder="New habit name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="flex-1 min-w-[140px] bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-gray-200 placeholder:text-gray-500 focus:outline-none focus:border-petal-400/50 focus:ring-1 focus:ring-petal-400/30"
      />
      <select
        value={pillar}
        onChange={(e) => setPillar(e.target.value)}
        className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-gray-200 focus:outline-none focus:border-petal-400/50"
      >
        <option value="physical" className="bg-[#0a0a0c]">Physical</option>
        <option value="mental" className="bg-[#0a0a0c]">Mental</option>
        <option value="confidence" className="bg-[#0a0a0c]">Confidence</option>
        <option value="spiritual" className="bg-[#0a0a0c]">Spiritual</option>
        <option value="growth" className="bg-[#0a0a0c]">Growth</option>
      </select>
      <NeonButton type="submit">Add Habit</NeonButton>
    </form>
  );
}

export default AddHabitForm;