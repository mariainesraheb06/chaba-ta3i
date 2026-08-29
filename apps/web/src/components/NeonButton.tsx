// apps/web/src/components/NeonButton.tsx
import type { ButtonHTMLAttributes, ReactNode } from "react";

interface NeonButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "ghost";
}

function NeonButton({ children, variant = "primary", className = "", ...props }: NeonButtonProps) {
  const base = "relative px-6 py-3 rounded-full font-medium transition-all duration-300";
  const primary =
    "bg-linear-to-r from-petal-600 to-magenta text-white shadow-[0_0_20px_rgba(249,90,156,0.5)] hover:shadow-[0_0_35px_rgba(249,90,156,0.8)] hover:scale-105";
  const ghost =
    "bg-white/5 backdrop-blur-md border border-white/15 text-gray-200 hover:bg-white/10 hover:border-petal-400/50";

  return (
    <button className={`${base} ${variant === "primary" ? primary : ghost} ${className}`} {...props}>
      {children}
    </button>
  );
}

export default NeonButton;