// server/src/routes/reports.routes.ts
import { Router } from "express";
import { requireAuth, type AuthRequest } from "../middleware/auth.middleware.js";
import { getWeeklyReport } from "../services/weeklyReport.service.js";

const router = Router();

router.get("/weekly", requireAuth, async (req: AuthRequest, res) => {
  try {
    const report = await getWeeklyReport(req.userId!);
    res.json(report);
  } catch (error) {
    console.log("Weekly report error:", error);
    res.status(500).json({ error: "Failed to generate weekly report" });
  }
});

export default router;