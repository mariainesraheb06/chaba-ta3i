// server/src/routes/posts.routes.ts
import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { requireAuth, type AuthRequest } from "../middleware/auth.middleware.js";
import { createNotification } from "../services/notification.service.js";

const router = Router();

// GET /posts?page=1 — paginated feed, newest first, includes author + like/comment counts.
router.get("/", requireAuth, async (req: AuthRequest, res) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const pageSize = 10;

    const posts = await prisma.post.findMany({
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
      include: {
        user: { select: { id: true, name: true, avatarUrl: true } },
        likes: true,
        comments: {
          include: { user: { select: { id: true, name: true, avatarUrl: true } } },
          orderBy: { createdAt: "asc" },
        },
      },
    });

    // Reshape so the frontend gets a simple likeCount + whether THIS user liked it,
    // instead of the raw likes array every time.
    const shaped = posts.map((post) => ({
      ...post,
      likeCount: post.likes.length,
      likedByMe: post.likes.some((l) => l.userId === req.userId),
      likes: undefined, // don't send the raw array, we've already summarized it
    }));

    res.json(shaped);
  } catch (error) {
    console.log("Get posts error:", error);
    res.status(500).json({ error: "Failed to fetch posts" });
  }
});

// POST /posts — create a new post.
router.post("/", requireAuth, async (req: AuthRequest, res) => {
  try {
    const { content, images } = req.body;

    if (!content) {
      return res.status(400).json({ error: "content is required" });
    }

    const post = await prisma.post.create({
      data: { content, images: images || [], userId: req.userId! },
      include: { user: { select: { id: true, name: true, avatarUrl: true } } },
    });

    res.status(201).json({ ...post, likeCount: 0, likedByMe: false, comments: [] });
  } catch (error) {
    console.log("Create post error:", error);
    res.status(500).json({ error: "Failed to create post" });
  }
});

// PUT /posts/:id — edit own post only.
router.put("/:id", requireAuth, async (req: AuthRequest, res) => {
  try {
    const id = req.params.id as string;
    const { content, images } = req.body;

    const existing = await prisma.post.findUnique({ where: { id } });
    if (!existing || existing.userId !== req.userId) {
      return res.status(404).json({ error: "Post not found" });
    }

    const updated = await prisma.post.update({
      where: { id },
      data: { content, images },
    });

    res.json(updated);
  } catch (error) {
    console.log("Update post error:", error);
    res.status(500).json({ error: "Failed to update post" });
  }
});

// DELETE /posts/:id — delete own post only.
router.delete("/:id", requireAuth, async (req: AuthRequest, res) => {
  try {
    const id = req.params.id as string;

    const existing = await prisma.post.findUnique({ where: { id } });
    if (!existing || existing.userId !== req.userId) {
      return res.status(404).json({ error: "Post not found" });
    }

    // Delete related likes/comments first (no cascade delete configured), then the post.
    await prisma.like.deleteMany({ where: { postId: id } });
    await prisma.comment.deleteMany({ where: { postId: id } });
    await prisma.post.delete({ where: { id } });

    res.status(204).send();
  } catch (error) {
    console.log("Delete post error:", error);
    res.status(500).json({ error: "Failed to delete post" });
  }
});

// POST /posts/:id/like — like a post (idempotent, safe to call once).
router.post("/:id/like", requireAuth, async (req: AuthRequest, res) => {
  try {
    const postId = req.params.id as string;

    await prisma.like.upsert({
      where: { userId_postId: { userId: req.userId!, postId } },
      update: {},
      create: { userId: req.userId!, postId },
    });

    const post = await prisma.post.findUnique({ where: { id: postId } });
    if (post && post.userId !== req.userId) {
      await createNotification(post.userId, "post_like", "Someone liked your post!");
    }

    res.status(201).json({ liked: true });
  } catch (error) {
    console.log("Like post error:", error);
    res.status(500).json({ error: "Failed to like post" });
  }
});

// DELETE /posts/:id/like — unlike a post.
router.delete("/:id/like", requireAuth, async (req: AuthRequest, res) => {
  try {
    const postId = req.params.id as string;

    await prisma.like.deleteMany({ where: { userId: req.userId, postId } });

    res.status(204).send();
  } catch (error) {
    console.log("Unlike post error:", error);
    res.status(500).json({ error: "Failed to unlike post" });
  }
});

// POST /posts/:id/comments — add a comment to a post.
router.post("/:id/comments", requireAuth, async (req: AuthRequest, res) => {
  try {
    const postId = req.params.id as string;
    const { content } = req.body;

    if (!content) {
      return res.status(400).json({ error: "content is required" });
    }

    const comment = await prisma.comment.create({
      data: { content, postId, userId: req.userId! },
      include: { user: { select: { id: true, name: true, avatarUrl: true } } },
    });

    res.status(201).json(comment);
  } catch (error) {
    console.log("Create comment error:", error);
    res.status(500).json({ error: "Failed to add comment" });
  }
});

// DELETE /comments/:id — delete own comment only. Note: mounted separately below.
router.delete("/comments/:id", requireAuth, async (req: AuthRequest, res) => {
  try {
    const id = req.params.id as string;

    const existing = await prisma.comment.findUnique({ where: { id } });
    if (!existing || existing.userId !== req.userId) {
      return res.status(404).json({ error: "Comment not found" });
    }

    await prisma.comment.delete({ where: { id } });
    res.status(204).send();
  } catch (error) {
    console.log("Delete comment error:", error);
    res.status(500).json({ error: "Failed to delete comment" });
  }
});

export default router;