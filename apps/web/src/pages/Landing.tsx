// apps/web/src/pages/Landing.tsx
import { Link } from "react-router-dom";
import FloatingParticlesDark from "../components/FloatingParticlesDark";
import GlowOrb from "../components/GlowOrb";
import FadeIn from "../components/FadeIn";
import SlideUp from "../components/SlideUp";
import NeonButton from "../components/NeonButton";
import GlassCard from "../components/GlassCard";

const dimensions = [
  { emoji: "🏃", title: "Body", desc: "Physical habits, fitness, nutrition — tracked daily." },
  { emoji: "🧠", title: "Mind & Soul", desc: "Journaling, mood, spirituality, personal growth." },
  { emoji: "💬", title: "AI Coach", desc: "Chaba gives you real advice based on your real progress." },
  { emoji: "📊", title: "Your Journey", desc: "Glow Score, streaks, levels — watch yourself grow." },
];

function Landing() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#07070a]">
      {/* Ambient nebula glow behind everything */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-petal-900/20 rounded-full blur-[120px] pointer-events-none" />

      <FloatingParticlesDark />

      <div className="relative max-w-2xl mx-auto px-6 pt-20 text-center">
        {/* Glowing planet behind the headline */}
        <div className="flex justify-center mb-[-140px]">
          <GlowOrb size={280} />
        </div>

        <FadeIn>
          <h1 className="relative text-5xl font-bold font-display bg-linear-to-r from-petal-200 via-petal-600 to-magenta bg-clip-text text-transparent mb-4">
            Welcome to Your Glow-Up Universe
          </h1>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="relative text-xl text-gray-300 mb-8">
            Become the girl you always wanted to be. 🌸
          </p>
        </FadeIn>

        <FadeIn delay={0.4}>
          <div className="relative flex flex-wrap gap-4 justify-center">
            <Link to="/login">
              <NeonButton variant="primary" className="text-lg px-8 py-3">
                Start Your Glow-Up
              </NeonButton>
            </Link>
            <Link to="/community">
              <NeonButton variant="ghost" className="text-lg px-8 py-3">
                Explore Your Universe
              </NeonButton>
            </Link>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-20 text-left">
          {dimensions.map((d, i) => (
            <SlideUp key={d.title} delay={0.1 * i}>
              <GlassCard className="hover:border-petal-400/40 hover:shadow-[0_0_25px_rgba(249,90,156,0.15)] transition-all duration-300">
                <div className="text-3xl mb-2">{d.emoji}</div>
                <h3 className="font-semibold font-display text-petal-200 mb-1">{d.title}</h3>
                <p className="text-sm text-gray-400">{d.desc}</p>
              </GlassCard>
            </SlideUp>
          ))}
        </div>

        <footer className="mt-20 pb-8 text-sm text-gray-500">
          Chaba Ta3i — your glow-up universe is waiting. 🌌
        </footer>
      </div>
    </div>
  );
}

export default Landing;