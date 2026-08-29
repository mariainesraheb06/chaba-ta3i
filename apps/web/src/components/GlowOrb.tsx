// apps/web/src/components/GlowOrb.tsx
interface GlowOrbProps {
  size?: number;
  className?: string;
}

function GlowOrb({ size = 200, className = "" }: GlowOrbProps) {
  return (
    <div
      className={`relative rounded-full animate-drift ${className}`}
      style={{ width: size, height: size }}
    >
      <div className="absolute inset-0 rounded-full bg-linear-to-br from-petal-400 via-petal-900 to-magenta blur-2xl opacity-60 animate-pulse-glow" />
      <div className="absolute inset-4 rounded-full bg-linear-to-br from-petal-200 to-petal-900 blur-md opacity-80" />
    </div>
  );
}

export default GlowOrb;