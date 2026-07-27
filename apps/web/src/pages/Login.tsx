// apps/web/src/pages/Login.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../lib/api";
import { useAuthStore } from "../store/useAuthStore";

function Login() {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const setAuth = useAuthStore((state) => state.setAuth);
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    try {
      if (isSignup) {
        await api.signup(email, password, name);
        // After signing up, log them in immediately.
        const result = await api.login(email, password);
        setAuth(result.token, result.user.email);
      } else {
        const result = await api.login(email, password);
        setAuth(result.token, result.user.email);
      }
      navigate("/dashboard"); // go to Dashboard after successful auth
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <div className="max-w-sm mx-auto p-6">
      <h2 className="text-2xl font-bold text-pink-600 mb-4">
        {isSignup ? "Sign Up" : "Log In"}
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        {isSignup && (
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border rounded-lg p-2"
          />
        )}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border rounded-lg p-2"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border rounded-lg p-2"
        />

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button type="submit" className="bg-pink-600 text-white py-2 rounded-lg">
          {isSignup ? "Sign Up" : "Log In"}
        </button>
      </form>

      <button
        onClick={() => setIsSignup(!isSignup)}
        className="text-sm text-gray-500 mt-3"
      >
        {isSignup ? "Already have an account? Log in" : "Need an account? Sign up"}
      </button>
    </div>
  );
}

export default Login;