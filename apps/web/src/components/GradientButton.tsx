// apps/web/src/components/GradientButton.tsx
import type { ButtonHTMLAttributes } from "react";
import { useState } from "react";

interface GradientButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

function GradientButton({ children, className = "", onClick, ...props }: GradientButtonProps) {
  // Tracks ripple circles so multiple quick clicks don't visually clash.
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([]);

  function handleClick(e: React.MouseEvent<HTMLButtonElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();

    setRipples((prev) => [...prev, { x, y, id }]);
    // Remove the ripple after its animation finishes, so they don't pile up in memory.
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 600);

    onClick?.(e); // still call whatever onClick the parent passed in
  }

  return (
    <button
      {...props}
      onClick={handleClick}
      className={`relative overflow-hidden bg-linear-to-r from-petal-400 to-petal-900 text-white font-medium rounded-xl px-5 py-2.5 shadow-md hover:shadow-[0_0_20px_rgba(249,90,156,0.6)] transition-shadow duration-300 ${className}`}
    >
      {children}
      {ripples.map((r) => (
        <span
          key={r.id}
          className="absolute rounded-full bg-white/40 animate-ping"
          style={{
            left: r.x - 10,
            top: r.y - 10,
            width: 20,
            height: 20,
          }}
        />
      ))}
    </button>
  );
}

export default GradientButton;