// server/src/middleware/auth.middleware.ts
import jwt from "jsonwebtoken";
import type { Request, Response, NextFunction } from "express";

// Express doesn't know about a custom "userId" property on req by default,
// so we extend the type to say "this request might carry a userId".
export interface AuthRequest extends Request {
  userId?: string;
}

// Middleware runs BEFORE the actual route handler. Its job here: check for a
// valid token, and either let the request continue or block it with a 401.
export function requireAuth(req: AuthRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization; // expects "Bearer <token>"

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: string };
    req.userId = decoded.userId; // attach the verified user id for later routes to use
    next(); // continue to the actual route handler
  } catch (error) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}