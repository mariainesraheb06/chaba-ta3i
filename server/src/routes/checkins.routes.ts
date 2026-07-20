// server/src/routes/checkins.routes.ts
import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { requireAuth, type AuthRequest } from "../middleware/auth.middleware.js";

const router = Router();

// POST /checkins — mark a habit done (or not) for a given date.
router.post("/", requireAuth, async (req: AuthRequest, res) => {
  try {
    const { habitId, date, completed } = req.body;

    if (!habitId || !date) {
      return res.status(400).json({ error: "habitId and date are required" });
    }

    // Confirm the habit actually belongs to this user before allowing a check-in on it.
    const habit = await prisma.habit.findUnique({ where: { id: habitId } });
    if (!habit || habit.userId !== req.userId) {
      return res.status(404).json({ error: "Habit not found" });
    }

    const checkIn = await prisma.checkIn.create({
      data: {
        habitId,
        date: new Date(date),
        completed: completed ?? true,
      },
    });

    res.status(201).json(checkIn);
  } catch (error) {
    console.log("Create check-in error:", error);
    res.status(500).json({ error: "Failed to create check-in" });
  }
});

// GET /checkins?habitId=xxx — get all check-ins for one habit.
router.get("/", requireAuth, async (req: AuthRequest, res) => {
  try {
    const habitId = req.query.habitId as string;

    if (!habitId) {
      return res.status(400).json({ error: "habitId query param is required" });
    }

    const habit = await prisma.habit.findUnique({ where: { id: habitId } });
    if (!habit || habit.userId !== req.userId) {
      return res.status(404).json({ error: "Habit not found" });
    }

    const checkIns = await prisma.checkIn.findMany({
      where: { habitId },
      orderBy: { date: "desc" },
    });

    res.json(checkIns);
  } catch (error) {
    console.log("Get check-ins error:", error);
    res.status(500).json({ error: "Failed to fetch check-ins" });
  }
});

export default router;