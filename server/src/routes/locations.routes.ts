// server/src/routes/locations.routes.ts
import { Router } from "express";
import { requireAuth, type AuthRequest } from "../middleware/auth.middleware.js";
import { findNearbyPlaces } from "../services/location.service.js";

const router = Router();

// GET /locations/nearby?lat=...&lng=...&category=gym
router.get("/nearby", requireAuth, async (req: AuthRequest, res) => {
  try {
    const lat = parseFloat(req.query.lat as string);
    const lng = parseFloat(req.query.lng as string);
    const category = req.query.category as string;

    if (isNaN(lat) || isNaN(lng) || !category) {
      return res.status(400).json({ error: "lat, lng, and category are required" });
    }

    const places = await findNearbyPlaces(lat, lng, category);
    res.json(places);
  } catch (error) {
    console.log("Get nearby places error:", error);
    res.status(500).json({ error: "Failed to fetch nearby places" });
  }
});

export default router;