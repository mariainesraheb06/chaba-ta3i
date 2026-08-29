// apps/web/src/components/StreakWidget.tsx
import GlassCard from "./GlassCard";

interface StreakWidgetProps {
  streak: number;
}

function StreakWidget({ streak }: StreakWidgetProps) {
  return (
    <GlassCard className="text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-petal-900/10 blur-2xl" />
      <p className="relative text-xs uppercase tracking-wide text-petal-400 font-medium mb-2">
        Current Streak
      </p>
      <div className="relative text-4xl font-bold font-display bg-linear-to-r from-petal-200 to-petal-900 bg-clip-text text-transparent">
        🔥 {streak}
      </div>
      <p className="relative text-sm text-gray-400 mt-1">day{streak === 1 ? "" : "s"} in a row</p>
    </GlassCard>
  );
}

export default StreakWidget;