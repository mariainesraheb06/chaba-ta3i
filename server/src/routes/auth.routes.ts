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

import jwt from "jsonwebtoken";

// POST /auth/login — verifies credentials and returns a JWT if correct.
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "email and password are required" });
    }

    // Find the user by email.
    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
      // Deliberately vague error — never reveal whether the email exists or not,
      // that's a security best practice (avoids leaking which emails are registered).
      return res.status(401).json({ error: "Invalid email or password" });
    }

    // bcrypt.compare checks the plain password against the stored hash —
    // you never "decrypt" a hash, you re-hash and compare.
    const passwordMatches = await bcrypt.compare(password, user.passwordHash);

    if (!passwordMatches) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    // Create a JWT containing the user's id, signed with your secret key.
    // Anyone with this token can prove "I am this user" without logging in again.
    const token = jwt.sign(
      { userId: user.id },
      process.env.JWT_SECRET!,
      { expiresIn: "7d" }
    );

    res.json({ token, user: { id: user.id, email: user.email, name: user.name } });
  } catch (error) {
    console.log("Login error:", error);
    res.status(500).json({ error: "Something went wrong during login" });
  }
});

export default router;