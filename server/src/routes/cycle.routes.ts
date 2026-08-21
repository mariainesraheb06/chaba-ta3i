// server/src/routes/cycle.routes.ts
import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { requireAuth, type AuthRequest } from "../middleware/auth.middleware.js";
import { getCycleStatus } from "../services/cycle.service.js";

const router = Router();

router.get("/status", requireAuth, async (req: AuthRequest, res) => {
  try {
    const status = await getCycleStatus(req.userId!);
    res.json(status);
  } catch (error) {
    console.log("Get cycle status error:", error);
    res.status(500).json({ error: "Failed to calculate cycle status" });
  }
});

router.post("/log", requireAuth, async (req: AuthRequest, res) => {
  try {
    const { periodStartDate } = req.body;

    if (!periodStartDate) {
      return res.status(400).json({ error: "periodStartDate is required" });
    }

    const log = await prisma.cycleLog.create({
      data: { periodStartDate: new Date(periodStartDate), userId: req.userId! },
    });

    res.status(201).json(log);
  } catch (error) {
    console.log("Log period error:", error);
    res.status(500).json({ error: "Failed to log period" });
  }
});

router.get("/history", requireAuth, async (req: AuthRequest, res) => {
  try {
    const logs = await prisma.cycleLog.findMany({
      where: { userId: req.userId },
      orderBy: { periodStartDate: "desc" },
    });
    res.json(logs);
  } catch (error) {
    console.log("Get cycle history error:", error);
    res.status(500).json({ error: "Failed to fetch cycle history" });
  }
});

export default router;
