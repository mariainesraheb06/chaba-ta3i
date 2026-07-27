// apps/web/src/components/StreakWidget.tsx
import GlassCard from "./GlassCard";

interface StreakWidgetProps {
  streak: number;
}

function StreakWidget({ streak }: StreakWidgetProps) {
  return (
    <GlassCard className="text-center">
      <p className="text-xs uppercase tracking-wide text-petal-600 font-medium mb-2">
        Current Streak
      </p>
      <div className="text-4xl font-bold font-display text-petal-900">🔥 {streak}</div>
      <p className="text-sm text-gray-500 mt-1">day{streak === 1 ? "" : "s"} in a row</p>
    </GlassCard>
  );
}

export default StreakWidget;