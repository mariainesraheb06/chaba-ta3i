// server/src/routes/chat.routes.ts
import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { requireAuth, type AuthRequest } from "../middleware/auth.middleware.js";
import { getChaCoachReply } from "../services/aiCoach.service.js";

const router = Router();

// POST /chat — send a message, get Chaba's reply, save both to history.
router.post("/", requireAuth, async (req: AuthRequest, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: "message is required" });
    }

    // Save the user's message first.
    await prisma.chatMessage.create({
      data: { userId: req.userId!, sender: "user", content: message },
    });

    const reply = await getChaCoachReply(req.userId!, message);

    // Save Chaba's reply too.
    const savedReply = await prisma.chatMessage.create({
      data: { userId: req.userId!, sender: "coach", content: reply },
    });

    res.json({ reply, id: savedReply.id });
  } catch (error) {
    console.log("Chat error:", error);
    res.status(500).json({ error: "Failed to get a reply from Chaba" });
  }
});

// GET /chat/history — fetch all past messages for the logged-in user.
router.get("/history", requireAuth, async (req: AuthRequest, res) => {
  try {
    const messages = await prisma.chatMessage.findMany({
      where: { userId: req.userId },
      orderBy: { createdAt: "asc" },
    });
    res.json(messages);
  } catch (error) {
    console.log("Get chat history error:", error);
    res.status(500).json({ error: "Failed to fetch chat history" });
  }
});

export default router;