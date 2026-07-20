// server/src/routes/auth.routes.ts
import { Router } from "express";
import bcrypt from "bcrypt";
import { prisma } from "../lib/prisma.js";

const router = Router();


router.post("/signup", async (req, res) => {
  try {
    // .parse() throws an error automatically if the data doesn't match the schema —
    // this replaces your manual if-checks with one line, and gives better error messages.
    const { email, password, name } = signupSchema.parse(req.body);

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: { email, passwordHash, name },
    });

    res.status(201).json({ id: user.id, email: user.email, name: user.name });
  } catch (error) {
    if (error instanceof z.ZodError) {
      // Validation failed — send back exactly what was wrong.
      return res.status(400).json({ error: error.issues[0].message });
    }
    console.log("Signup error:", error);
    res.status(500).json({ error: "Something went wrong during signup" });
  }
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, "Password is required"),
});
import jwt from "jsonwebtoken";

// POST /auth/login — verifies credentials and returns a JWT if correct.
router.post("/login", async (req, res) => {
  try {
     const { email, password } = loginSchema.parse(req.body);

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

import { z } from "zod";

// A "schema" describes exactly what shape/rules incoming data must follow.
const signupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6, "Password must be at least 6 characters"),
  name: z.string().min(1, "Name is required"),
});

export default router;