// server/src/routes/advice.routes.ts
import { Router } from "express";
import { requireAuth, type AuthRequest } from "../middleware/auth.middleware.js";
import { getDailyAdvice } from "../services/advice.service.js";

const router = Router();

router.get("/daily", requireAuth, async (req: AuthRequest, res) => {
  try {
    const advice = await getDailyAdvice(req.userId!);
    res.json(advice);
  } catch (error) {
    console.log("Get daily advice error:", error);
    res.status(500).json({ error: "Failed to get advice" });
  }
});

export default router;