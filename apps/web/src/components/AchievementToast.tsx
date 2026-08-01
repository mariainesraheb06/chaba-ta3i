// apps/web/src/components/AchievementToast.tsx
import { motion, AnimatePresence } from "framer-motion";

interface Achievement {
  name: string;
  description: string;
  emoji: string;
}

interface AchievementToastProps {
  achievement: Achievement | null;
  onDismiss: () => void;
}

function AchievementToast({ achievement, onDismiss }: AchievementToastProps) {
  return (
    <AnimatePresence>
      {achievement && (
        <motion.div
          initial={{ opacity: 0, y: -50, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 0, y: -50, x: "-50%" }}
          transition={{ duration: 0.4 }}
          className="fixed top-6 left-1/2 z-50 bg-white/90 backdrop-blur-md border border-petal-200 rounded-2xl shadow-xl px-6 py-4 flex items-center gap-3"
          onAnimationComplete={() => {
            // Auto-dismiss after a few seconds once the entrance animation finishes.
            setTimeout(onDismiss, 3000);
          }}
        >
          <span className="text-3xl">{achievement.emoji}</span>
          <div>
            <p className="text-xs uppercase tracking-wide text-petal-600 font-medium">Achievement Unlocked!</p>
            <p className="font-display font-semibold text-gray-800">{achievement.name}</p>
            <p className="text-sm text-gray-500">{achievement.description}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default AchievementToast;