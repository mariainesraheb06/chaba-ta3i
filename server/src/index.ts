// server/src/index.ts
import "dotenv/config";
import express from "express";
import authRoutes from "./routes/auth.routes.js";

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/auth", authRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

import { requireAuth, type AuthRequest } from "./middleware/auth.middleware.js";

// Add this route anywhere after app.use(express.json()):
app.get("/me", requireAuth, (req: AuthRequest, res) => {
  res.json({ userId: req.userId });
});

import habitRoutes from "./routes/habits.routes.js";

// add this line alongside your other app.use lines:
app.use("/habits", habitRoutes);

import checkinRoutes from "./routes/checkins.routes.js";
import moodRoutes from "./routes/moods.routes.js";

// add alongside your other app.use lines:
app.use("/checkins", checkinRoutes);
app.use("/moods", moodRoutes);