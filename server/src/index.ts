// server/src/index.ts
import "dotenv/config";
import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import habitRoutes from "./routes/habits.routes.js";
import checkinRoutes from "./routes/checkins.routes.js";
import moodRoutes from "./routes/moods.routes.js";
import { requireAuth, type AuthRequest } from "./middleware/auth.middleware.js";
import chatRoutes from "./routes/chat.routes.js";
import reportRoutes from "./routes/reports.routes.js";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/me", requireAuth, (req: AuthRequest, res) => {
  res.json({ userId: req.userId });
});

app.use("/auth", authRoutes);
app.use("/habits", habitRoutes);
app.use("/checkins", checkinRoutes);
app.use("/moods", moodRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});


// add alongside your other app.use lines:
app.use("/chat", chatRoutes);

// add alongside your other app.use lines:
app.use("/reports", reportRoutes);