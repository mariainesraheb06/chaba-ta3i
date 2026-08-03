// server/src/routes/moods.routes.ts
import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { requireAuth, type AuthRequest } from "../middleware/auth.middleware.js";
import { checkFirstJournalEntry } from "../services/achievements.service.js";


const router = Router();

// POST /moods — create a journal/mood entry for the logged-in user.
router.post("/", requireAuth, async (req: AuthRequest, res) => {
  try {
    const { moodEmoji, note, images, emotions, tags } = req.body;

    if (!moodEmoji || !note) {
      return res.status(400).json({ error: "moodEmoji and note are required" });
    }

    const mood = await prisma.mood.create({
      data: {
        moodEmoji,
        note,
        images: images || [],
        emotions: emotions || [],
        tags: tags || [],
        userId: req.userId!,
      },
    });

    await checkFirstJournalEntry(req.userId!);

    res.status(201).json(mood);
  } catch (error) {
    console.log("Create mood error:", error);
    res.status(500).json({ error: "Failed to create mood entry" });
  }
});

// GET /moods — get all mood entries for the logged-in user.
router.get("/", requireAuth, async (req: AuthRequest, res) => {
  try {
    const moods = await prisma.mood.findMany({
      where: { userId: req.userId },
      orderBy: { date: "desc" },
    });

    res.json(moods);
  } catch (error) {
    console.log("Get moods error:", error);
    res.status(500).json({ error: "Failed to fetch mood entries" });
  }
});

export default router;