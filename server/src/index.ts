// server/src/index.ts
import "dotenv/config";
import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import habitRoutes from "./routes/habits.routes.js";
import checkinRoutes from "./routes/checkins.routes.js";
import moodRoutes from "./routes/moods.routes.js";
import chatRoutes from "./routes/chat.routes.js";
import reportRoutes from "./routes/reports.routes.js";
import postRoutes from "./routes/posts.routes.js";
import { requireAuth, type AuthRequest } from "./middleware/auth.middleware.js";
import boardRoutes from "./routes/boards.routes.js";
import cycleRoutes from "./routes/cycle.routes.js";
import locationRoutes from "./routes/locations.routes.js";
import adviceRoutes from "./routes/advice.routes.js";
import notificationRoutes from "./routes/notifications.routes.js";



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
app.use("/chat", chatRoutes);
app.use("/reports", reportRoutes);
app.use("/posts", postRoutes);
app.use("/boards", boardRoutes);
app.use("/cycle", cycleRoutes);
app.use("/locations", locationRoutes);
app.use("/advice", adviceRoutes);
app.use("/notifications", notificationRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});