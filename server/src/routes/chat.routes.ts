// server/src/routes/chat.routes.ts
import { Router } from "express";
import { requireAuth, type AuthRequest } from "../middleware/auth.middleware.js";
import { getChaCoachReply } from "../services/aiCoach.service.js";

const router = Router();

router.post("/", requireAuth, async (req: AuthRequest, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: "message is required" });
    }

    const reply = await getChaCoachReply(req.userId!, message);

    res.json({ reply });
  } catch (error) {
    console.log("Chat error:", error);
    res.status(500).json({ error: "Failed to get a reply from Chaba" });
  }
});

export default router;