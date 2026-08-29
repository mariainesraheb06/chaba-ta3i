// apps/web/src/components/HabitCard.tsx
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { api } from "../lib/api";

interface HabitCardProps {
  id: string;
  name: string;
  pillar: string;
  onCheckIn?: () => void;
}

function HabitCard({ id, name, pillar, onCheckIn }: HabitCardProps) {
  const [isDone, setIsDone] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showXp, setShowXp] = useState(false);

  async function handleToggle() {
    if (isDone || saving) return;

    setSaving(true);
    try {
      const today = new Date().toISOString().split("T")[0];
      await api.createCheckIn(id, today, true);
      setIsDone(true);
      setShowXp(true);
      setTimeout(() => setShowXp(false), 1200);
      onCheckIn?.();
    } catch (err) {
      console.log("Failed to check in:", err);
    } finally {
      setSaving(false);
    }
  }

  return (
    <motion.div
      onClick={handleToggle}
      whileTap={{ scale: 0.98 }}
      className={`relative cursor-pointer rounded-xl border p-4 mb-3 transition-colors ${
        isDone
          ? "bg-petal-900/10 border-petal-400/30"
          : "bg-white/[0.03] border-white/10 hover:border-white/20"
      } ${saving ? "opacity-60" : ""}`}
    >
      <h3 className="text-lg font-semibold text-gray-100">{name}</h3>
      <p className="text-sm text-gray-500 capitalize">Pillar: {pillar}</p>
      <p className="text-sm mt-1 text-gray-300">
        {saving ? "Saving..." : isDone ? "✅ Done today" : "⬜ Tap to check in"}
      </p>

      <AnimatePresence>
        {showXp && (
          <motion.div
            initial={{ opacity: 0, y: 0, scale: 0.8 }}
            animate={{ opacity: 1, y: -20, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute top-2 right-3 text-petal-300 font-bold text-sm"
          >
            ✨ +10 XP
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default HabitCard;