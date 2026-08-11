// server/src/routes/auth.routes.ts
import { Router } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { prisma } from "../lib/prisma.js";
import { requireAuth, type AuthRequest } from "../middleware/auth.middleware.js";

const router = Router();

const signupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6, "Password must be at least 6 characters"),
  name: z.string().min(1, "Name is required"),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, "Password is required"),
});

router.post("/signup", async (req, res) => {
  try {
    const { email, password, name } = signupSchema.parse(req.body);

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: { email, passwordHash, name },
    });

    res.status(201).json({ id: user.id, email: user.email, name: user.name });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.issues[0].message });
    }
    console.log("Signup error:", error);
    res.status(500).json({ error: "Something went wrong during signup" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = loginSchema.parse(req.body);

    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const passwordMatches = await bcrypt.compare(password, user.passwordHash);

    if (!passwordMatches) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const token = jwt.sign(
      { userId: user.id },
      process.env.JWT_SECRET!,
      { expiresIn: "7d" }
    );

    res.json({ token, user: { id: user.id, email: user.email, name: user.name } });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.issues[0].message });
    }
    console.log("Login error:", error);
    res.status(500).json({ error: "Something went wrong during login" });
  }
});

router.get("/me", requireAuth, async (req: AuthRequest, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.userId },
      select: {
        id: true,
        email: true,
        name: true,
        avatarUrl: true,
        coverUrl: true,
        xp: true,
        level: true,
        currentStreak: true,
        longestStreak: true,
      },
    });
    res.json(user);
  } catch (error) {
    console.log("Get profile error:", error);
    res.status(500).json({ error: "Failed to fetch profile" });
  }
});

router.patch("/me", requireAuth, async (req: AuthRequest, res) => {
  try {
    const { avatarUrl, coverUrl } = req.body;

    const user = await prisma.user.update({
      where: { id: req.userId },
      data: {
        ...(avatarUrl && { avatarUrl }),
        ...(coverUrl && { coverUrl }),
      },
      select: {
        id: true,
        email: true,
        name: true,
        avatarUrl: true,
        coverUrl: true,
        xp: true,
        level: true,
        currentStreak: true,
        longestStreak: true,
      },
    });

    res.json(user);
  } catch (error) {
    console.log("Update profile error:", error);
    res.status(500).json({ error: "Failed to update profile" });
  }
});

router.get("/achievements", requireAuth, async (req: AuthRequest, res) => {
  try {
    const unlocked = await prisma.userAchievement.findMany({
      where: { userId: req.userId },
      include: { achievement: true },
      orderBy: { unlockedAt: "desc" },
    });
    res.json(unlocked);
  } catch (error) {
    console.log("Get achievements error:", error);
    res.status(500).json({ error: "Failed to fetch achievements" });
  }
});

router.get("/activity", requireAuth, async (req: AuthRequest, res) => {
  try {
    const ninetyDaysAgo = new Date();
    ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);

    const habits = await prisma.habit.findMany({
      where: { userId: req.userId },
      include: { checkIns: { where: { date: { gte: ninetyDaysAgo }, completed: true } } },
    });

    const dateSet = new Set<string>();
    for (const habit of habits) {
      for (const c of habit.checkIns) {
        dateSet.add(c.date.toISOString().split("T")[0]);
      }
    }

    res.json({ activeDates: Array.from(dateSet) });
  } catch (error) {
    console.log("Get activity error:", error);
    res.status(500).json({ error: "Failed to fetch activity" });
  }
});

export default router;