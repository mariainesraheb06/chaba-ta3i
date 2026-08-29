// apps/web/src/components/GlassCard.tsx
import type { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

function GlassCard({ children, className = "" }: GlassCardProps) {
  return (
    <div
      className={`bg-white/[0.04] backdrop-blur-md border border-white/10 rounded-2xl shadow-lg shadow-black/40 p-6 ${className}`}
    >
      {children}
    </div>
  );
}

export default GlassCard;
