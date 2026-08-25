// server/src/routes/notifications.routes.ts
import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { requireAuth, type AuthRequest } from "../middleware/auth.middleware.js";

const router = Router();

router.get("/", requireAuth, async (req: AuthRequest, res) => {
  try {
    const notifications = await prisma.notification.findMany({
      where: { userId: req.userId },
      orderBy: { createdAt: "desc" },
      take: 30,
    });
    res.json(notifications);
  } catch (error) {
    console.log("Get notifications error:", error);
    res.status(500).json({ error: "Failed to fetch notifications" });
  }
});

router.put("/:id/read", requireAuth, async (req: AuthRequest, res) => {
  try {
    const id = req.params.id as string;

    const existing = await prisma.notification.findUnique({ where: { id } });
    if (!existing || existing.userId !== req.userId) {
      return res.status(404).json({ error: "Notification not found" });
    }

    const updated = await prisma.notification.update({ where: { id }, data: { read: true } });
    res.json(updated);
  } catch (error) {
    console.log("Mark notification read error:", error);
    res.status(500).json({ error: "Failed to update notification" });
  }
});

export default router;
