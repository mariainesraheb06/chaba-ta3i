// apps/web/src/components/HabitCard.tsx
import { useState } from "react";
import { api } from "../lib/api";

interface HabitCardProps {
  id: string;
  name: string;
  pillar: string;
  onCheckIn?: () => void; // lets the parent (Dashboard) react after a real check-in succeeds
}

function HabitCard({ id, name, pillar, onCheckIn }: HabitCardProps) {
  const [isDone, setIsDone] = useState(false);
  const [saving, setSaving] = useState(false);

  async function handleToggle() {
    if (isDone || saving) return; // keep it simple for now: only allow marking done, not un-doing, and prevent double-clicks

    setSaving(true);
    try {
      const today = new Date().toISOString().split("T")[0]; // "YYYY-MM-DD"
      await api.createCheckIn(id, today, true);
      setIsDone(true);
      onCheckIn?.(); // tell the parent a real check-in just happened
    } catch (err) {
      console.log("Failed to check in:", err);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div
      onClick={handleToggle}
      className={`cursor-pointer rounded-xl border p-4 mb-3 shadow-sm transition-colors ${
        isDone ? "bg-green-100 border-green-300" : "bg-white border-gray-200"
      } ${saving ? "opacity-60" : ""}`}
    >
      <h3 className="text-lg font-semibold text-gray-800">{name}</h3>
      <p className="text-sm text-gray-500 capitalize">Pillar: {pillar}</p>
      <p className="text-sm mt-1">
        {saving ? "Saving..." : isDone ? "✅ Done today" : "⬜ Tap to check in"}
      </p>
    </div>
  );
}

export default HabitCard;