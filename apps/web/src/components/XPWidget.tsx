// apps/web/src/components/XPWidget.tsx
import GlassCard from "./GlassCard";

interface XPWidgetProps {
  xp: number;
  level: number;
}

function XPWidget({ xp, level }: XPWidgetProps) {
  // Simple rule for today's visual: 100 XP per level, progress bar within the current level.
  const xpIntoLevel = xp % 100;

  return (
    <GlassCard>
      <p className="text-xs uppercase tracking-wide text-petal-600 font-medium mb-2">
        Level {level}
      </p>
      <div className="w-full bg-gray-200 rounded-full h-3 mb-1">
        <div
          className="bg-linear-to-r from-petal-400 to-petal-900 h-3 rounded-full transition-all"
          style={{ width: `${xpIntoLevel}%` }}
        />
      </div>
      <p className="text-sm text-gray-500">{xpIntoLevel} / 100 XP to next level</p>
    </GlassCard>
  );
}

export default XPWidget;
