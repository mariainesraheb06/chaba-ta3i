// apps/web/src/components/XPWidget.tsx
import GlassCard from "./GlassCard";

interface XPWidgetProps {
  xp: number;
  level: number;
}

function XPWidget({ xp, level }: XPWidgetProps) {
  const xpIntoLevel = xp % 100;

  return (
    <GlassCard>
      <p className="text-xs uppercase tracking-wide text-petal-400 font-medium mb-2">
        Level {level}
      </p>
      <div className="w-full bg-white/10 rounded-full h-3 mb-1 overflow-hidden">
        <div
          className="bg-linear-to-r from-petal-400 to-petal-900 h-3 rounded-full transition-all shadow-[0_0_10px_rgba(249,90,156,0.6)]"
          style={{ width: `${xpIntoLevel}%` }}
        />
      </div>
      <p className="text-sm text-gray-400">{xpIntoLevel} / 100 XP to next level</p>
    </GlassCard>
  );
}

export default XPWidget;