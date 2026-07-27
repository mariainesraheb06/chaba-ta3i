// apps/web/src/pages/Landing.tsx
import { Link } from "react-router-dom";
import FloatingPetals from "../components/FloatingPetals";
import FadeIn from "../components/FadeIn";
import SlideUp from "../components/SlideUp";
import GradientButton from "../components/GradientButton";
import GlassCard from "../components/GlassCard";

const features = [
  { emoji: "🏃", title: "Track Your Habits", desc: "Physical, mental, spiritual, and growth — all in one place." },
  { emoji: "💬", title: "AI Coach", desc: "Chaba gives you real advice based on your real progress." },
  { emoji: "📊", title: "Weekly Reports", desc: "See your Glow Score and level up as you grow." },
];

function Landing() {
  return (
    // "relative" here lets FloatingPetals (which uses "absolute inset-0")
    // position itself relative to THIS container, not the whole page.
    <div className="relative min-h-screen overflow-hidden">
      <FloatingPetals />

      <div className="relative max-w-2xl mx-auto px-6 pt-20 text-center">
        <FadeIn>
          <h1 className="text-5xl font-bold font-display bg-linear-to-r from-petal-200 to-petal-900 bg-clip-text text-transparent mb-4">
            Chaba Ta3i 🌸
          </h1>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="text-xl text-gray-600 mb-8">
            Your Glow-Up Journey Starts Here.
          </p>
        </FadeIn>

        <FadeIn delay={0.4}>
          <Link to="/login">
            <GradientButton className="text-lg px-8 py-3">
              Start Your Journey
            </GradientButton>
          </Link>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-16 text-left">
          {features.map((f, i) => (
            <SlideUp key={f.title} delay={0.1 * i}>
              <GlassCard>
                <div className="text-3xl mb-2">{f.emoji}</div>
                <h3 className="font-semibold font-display text-petal-900 mb-1">{f.title}</h3>
                <p className="text-sm text-gray-500">{f.desc}</p>
              </GlassCard>
            </SlideUp>
          ))}
        </div>

        <footer className="mt-20 pb-8 text-sm text-gray-400">
          Chaba Ta3i — become the best version of yourself, one habit at a time.
        </footer>
      </div>
    </div>
  );
}

export default Landing;