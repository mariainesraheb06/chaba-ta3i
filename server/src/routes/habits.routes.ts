// server/src/routes/habits.routes.ts
import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { requireAuth, type AuthRequest } from "../middleware/auth.middleware.js";
import { checkFirstHabit } from "../services/achievements.service.js";


const router = Router();

// Every route below runs requireAuth first — no habit data without a valid token.

// GET /habits — list only the logged-in user's habits.
router.get("/", requireAuth, async (req: AuthRequest, res) => {
  try {
    const habits = await prisma.habit.findMany({
      where: { userId: req.userId },
      orderBy: { createdAt: "desc" },
    });
    res.json(habits);
  } catch (error) {
    console.log("Get habits error:", error);
    res.status(500).json({ error: "Failed to fetch habits" });
  }
});

// POST /habits — create a new habit for the logged-in user.
router.post("/", requireAuth, async (req: AuthRequest, res) => {
  try {
    const { name, pillar, frequency } = req.body;

    if (!name || !pillar) {
      return res.status(400).json({ error: "name and pillar are required" });
    }

    const habit = await prisma.habit.create({
      data: {
        name,
        pillar,
        frequency: frequency || "daily",
        userId: req.userId!,
      },
    });
    await checkFirstHabit(req.userId!);

    res.status(201).json(habit);
  } catch (error) {
    console.log("Create habit error:", error);
    res.status(500).json({ error: "Failed to create habit" });
  }
});

// PUT /habits/:id — update a habit (only if it belongs to this user).
router.put("/:id", requireAuth, async (req: AuthRequest, res) => {
  try {
    const id = req.params.id as string;
    const { name, pillar, frequency } = req.body;

    // First confirm this habit actually belongs to the logged-in user.
    const existing = await prisma.habit.findUnique({ where: { id } });
    if (!existing || existing.userId !== req.userId) {
      return res.status(404).json({ error: "Habit not found" });
    }

    const updated = await prisma.habit.update({
      where: { id },
      data: { name, pillar, frequency },
    });

    res.json(updated);
  } catch (error) {
    console.log("Update habit error:", error);
    res.status(500).json({ error: "Failed to update habit" });
  }
});

// DELETE /habits/:id — delete a habit (only if it belongs to this user).
router.delete("/:id", requireAuth, async (req: AuthRequest, res) => {
  try {
    const id= req.params.id as string;

    const existing = await prisma.habit.findUnique({ where: { id } });
    if (!existing || existing.userId !== req.userId) {
      return res.status(404).json({ error: "Habit not found" });
    }

    await prisma.habit.delete({ where: { id } });
    res.status(204).send();
  } catch (error) {
    console.log("Delete habit error:", error);
    res.status(500).json({ error: "Failed to delete habit" });
  }
});

import { calculateStreak } from "../services/streak.service.js";

// GET /habits/:id/streak — returns the real current streak for one habit.
router.get("/:id/streak", requireAuth, async (req: AuthRequest, res) => {
  try {
    const id = req.params.id as string;

    const habit = await prisma.habit.findUnique({ where: { id } });
    if (!habit || habit.userId !== req.userId) {
      return res.status(404).json({ error: "Habit not found" });
    }

    const streak = await calculateStreak(id);
    res.json({ habitId: id, streak });
  } catch (error) {
    console.log("Get streak error:", error);
    res.status(500).json({ error: "Failed to calculate streak" });
  }
});

export default router;