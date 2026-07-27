// apps/web/src/components/GlassCard.tsx
import type { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string; // lets pages add extra spacing/width without editing this file
}

function GlassCard({ children, className = "" }: GlassCardProps) {
  return (
    <div
      className={`bg-white/60 backdrop-blur-md border border-white/40 rounded-2xl shadow-lg p-6 ${className}`}
    >
      {children}
    </div>
  );
}

export default GlassCard;