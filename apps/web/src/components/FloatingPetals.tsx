// apps/web/src/components/FloatingPetals.tsx
import { motion } from "framer-motion";

// A handful of petals at different starting positions, each drifting
// independently using slightly different durations/delays so they don't move in sync.
const petals = [
  { left: "10%", size: 24, duration: 12, delay: 0 },
  { left: "25%", size: 18, duration: 15, delay: 2 },
  { left: "50%", size: 28, duration: 10, delay: 1 },
  { left: "70%", size: 20, duration: 14, delay: 3 },
  { left: "85%", size: 22, duration: 11, delay: 0.5 },
];

function FloatingPetals() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {petals.map((p, i) => (
        <motion.div
          key={i}
          className="absolute text-petal-600"
          style={{ left: p.left, fontSize: p.size, top: "-40px" }}
          animate={{
            y: ["0vh", "110vh"],
            rotate: [0, 360],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          🌸
        </motion.div>
      ))}
    </div>
  );
}

export default FloatingPetals;