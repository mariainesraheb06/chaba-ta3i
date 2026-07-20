// server/src/routes/auth.routes.ts
import { Router } from "express";
import bcrypt from "bcrypt";
import { prisma } from "../lib/prisma.js";

const router = Router();

router.post("/signup", async (req, res) => {
  try {
    const { email, password, name } = req.body;

    if (!email || !password || !name) {
      return res.status(400).json({ error: "email, password, and name are required" });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: { email, passwordHash, name },
    });

    res.status(201).json({ id: user.id, email: user.email, name: user.name });
  } catch (error) {
    console.log("Signup error:", error);
    res.status(500).json({ error: "Something went wrong during signup" });
  }
});

export default router;