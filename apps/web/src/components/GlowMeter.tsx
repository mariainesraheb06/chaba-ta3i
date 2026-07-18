// apps/web/src/components/GlowMeter.tsx
interface GlowMeterProps {
  score: number; // 0–100
}

function GlowMeter({ score }: GlowMeterProps) {
  // An SVG circle's stroke can be "dashed" using its own full circumference,
  // then we offset it based on the score to create a fill effect.
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center mb-6">
      <svg width="150" height="150" className="-rotate-90">
        {/* Background track circle */}
        <circle
          cx="75"
          cy="75"
          r={radius}
          stroke="#e5e7eb"
          strokeWidth="12"
          fill="none"
        />
        {/* Foreground progress circle */}
        <circle
          cx="75"
          cy="75"
          r={radius}
          stroke="#ec4899"
          strokeWidth="12"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      {/* Score number, placed on top of the circle using negative margin */}
      <div className="-mt-24 text-2xl font-bold text-pink-600">{score}</div>
      <p className="text-gray-500 mt-16">Glow Score</p>
    </div>
  );
}

export default GlowMeter;