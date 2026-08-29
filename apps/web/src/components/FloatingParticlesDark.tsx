// apps/web/src/components/FloatingParticlesDark.tsx
import { motion } from "framer-motion";

const particles = Array.from({ length: 18 }, () => ({
  left: `${Math.random() * 100}%`,
  size: Math.random() * 3 + 1,
  duration: Math.random() * 8 + 10,
  delay: Math.random() * 5,
}));

function FloatingParticlesDark() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-petal-400"
          style={{ left: p.left, width: p.size, height: p.size, top: "100%" }}
          animate={{ y: ["0%", "-120vh"], opacity: [0, 0.8, 0] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "linear" }}
        />
      ))}
    </div>
  );
}

export default FloatingParticlesDark;