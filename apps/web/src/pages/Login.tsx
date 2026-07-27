// apps/web/src/pages/Login.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff } from "lucide-react";
import { api } from "../lib/api";
import { useAuthStore } from "../store/useAuthStore";
import GlassCard from "../components/GlassCard";
import GradientButton from "../components/GradientButton";
import FloatingPetals from "../components/FloatingPetals";

function Login() {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const setAuth = useAuthStore((state) => state.setAuth);
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    try {
      if (isSignup) {
        await api.signup(email, password, name);
        const result = await api.login(email, password);
        setAuth(result.token, result.user.email);
      } else {
        const result = await api.login(email, password);
        setAuth(result.token, result.user.email);
      }
      navigate("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-linear-to-b from-petal-100/40 to-petal-200/40">
      <FloatingPetals />

      {/* AnimatePresence lets a component's EXIT animation play before it's
          removed, and "mode" here isn't set, so it just handles the initial
          entrance animation for this single card cleanly. */}
      <AnimatePresence mode="wait">
        <motion.div
          key={isSignup ? "signup" : "login"}
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10 }}
          transition={{ duration: 0.3 }}
          className="relative z-10 w-full max-w-sm px-6"
        >
          <GlassCard>
            <h2 className="text-2xl font-bold font-display text-center text-petal-900 mb-6">
              {isSignup ? "Join Chaba Ta3i" : "Welcome Back"}
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              {isSignup && (
                <input
                  type="text"
                  placeholder="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="border border-petal-200 rounded-lg p-2 bg-white/70 focus:outline-none focus:ring-2 focus:ring-petal-400 transition"
                />
              )}

              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border border-petal-200 rounded-lg p-2 bg-white/70 focus:outline-none focus:ring-2 focus:ring-petal-400 transition"
              />

              {/* Wrapping relative so the eye icon can be absolutely positioned inside */}
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="border border-petal-200 rounded-lg p-2 pr-10 w-full bg-white/70 focus:outline-none focus:ring-2 focus:ring-petal-400 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-petal-600 transition"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              <AnimatePresence>
                {error && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-red-500 text-sm"
                  >
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>

              <GradientButton type="submit" className="mt-2">
                {isSignup ? "Sign Up" : "Log In"}
              </GradientButton>
            </form>

            <button
              onClick={() => setIsSignup(!isSignup)}
              className="text-sm text-gray-500 mt-4 w-full text-center hover:text-petal-600 transition"
            >
              {isSignup ? "Already have an account? Log in" : "Need an account? Sign up"}
            </button>
          </GlassCard>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default Login;