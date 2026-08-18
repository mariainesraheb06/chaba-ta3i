// server/src/routes/boards.routes.ts
import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { requireAuth, type AuthRequest } from "../middleware/auth.middleware.js";

const router = Router();

// GET /boards — list the logged-in user's boards, with a cover image (first image) and count.
router.get("/", requireAuth, async (req: AuthRequest, res) => {
  try {
    const boards = await prisma.board.findMany({
      where: { userId: req.userId },
      orderBy: { createdAt: "desc" },
      include: { images: { orderBy: { order: "asc" }, take: 1 } },
    });

    const shaped = boards.map((b) => ({
      id: b.id,
      name: b.name,
      createdAt: b.createdAt,
      coverImage: b.images[0]?.imageUrl || null,
    }));

    res.json(shaped);
  } catch (error) {
    console.log("Get boards error:", error);
    res.status(500).json({ error: "Failed to fetch boards" });
  }
});

// GET /boards/:id — one board with all its images, ordered.
router.get("/:id", requireAuth, async (req: AuthRequest, res) => {
  try {
    const id = req.params.id as string;

    const board = await prisma.board.findUnique({
      where: { id },
      include: { images: { orderBy: { order: "asc" } } },
    });

    if (!board || board.userId !== req.userId) {
      return res.status(404).json({ error: "Board not found" });
    }

    res.json(board);
  } catch (error) {
    console.log("Get board error:", error);
    res.status(500).json({ error: "Failed to fetch board" });
  }
});

// POST /boards — create a new board.
router.post("/", requireAuth, async (req: AuthRequest, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ error: "name is required" });
    }

    const board = await prisma.board.create({
      data: { name, userId: req.userId! },
    });

    res.status(201).json({ ...board, images: [] });
  } catch (error) {
    console.log("Create board error:", error);
    res.status(500).json({ error: "Failed to create board" });
  }
});

// PUT /boards/:id — rename a board.
router.put("/:id", requireAuth, async (req: AuthRequest, res) => {
  try {
    const id = req.params.id as string;
    const { name } = req.body;

    const existing = await prisma.board.findUnique({ where: { id } });
    if (!existing || existing.userId !== req.userId) {
      return res.status(404).json({ error: "Board not found" });
    }

    const updated = await prisma.board.update({ where: { id }, data: { name } });
    res.json(updated);
  } catch (error) {
    console.log("Update board error:", error);
    res.status(500).json({ error: "Failed to update board" });
  }
});

// DELETE /boards/:id — delete a board and all its images.
router.delete("/:id", requireAuth, async (req: AuthRequest, res) => {
  try {
    const id = req.params.id as string;

    const existing = await prisma.board.findUnique({ where: { id } });
    if (!existing || existing.userId !== req.userId) {
      return res.status(404).json({ error: "Board not found" });
    }

    await prisma.boardImage.deleteMany({ where: { boardId: id } });
    await prisma.board.delete({ where: { id } });

    res.status(204).send();
  } catch (error) {
    console.log("Delete board error:", error);
    res.status(500).json({ error: "Failed to delete board" });
  }
});

// POST /boards/:id/images — add an image to a board.
router.post("/:id/images", requireAuth, async (req: AuthRequest, res) => {
  try {
    const boardId = req.params.id as string;
    const { imageUrl } = req.body;

    if (!imageUrl) {
      return res.status(400).json({ error: "imageUrl is required" });
    }

    const board = await prisma.board.findUnique({ where: { id: boardId } });
    if (!board || board.userId !== req.userId) {
      return res.status(404).json({ error: "Board not found" });
    }

    // Put the new image at the end of the current order.
    const count = await prisma.boardImage.count({ where: { boardId } });

    const image = await prisma.boardImage.create({
      data: { imageUrl, boardId, order: count },
    });

    res.status(201).json(image);
  } catch (error) {
    console.log("Add image error:", error);
    res.status(500).json({ error: "Failed to add image" });
  }
});

// DELETE /boards/images/:id — remove a single image.
router.delete("/images/:id", requireAuth, async (req: AuthRequest, res) => {
  try {
    const id = req.params.id as string;

    const image = await prisma.boardImage.findUnique({
      where: { id },
      include: { board: true },
    });

    if (!image || image.board.userId !== req.userId) {
      return res.status(404).json({ error: "Image not found" });
    }

    await prisma.boardImage.delete({ where: { id } });
    res.status(204).send();
  } catch (error) {
    console.log("Delete image error:", error);
    res.status(500).json({ error: "Failed to delete image" });
  }
});

// PUT /boards/:id/reorder — update the order of all images in a board at once.
router.put("/:id/reorder", requireAuth, async (req: AuthRequest, res) => {
  try {
    const boardId = req.params.id as string;
    const { imageIds } = req.body; // array of image IDs in their new order

    const board = await prisma.board.findUnique({ where: { id: boardId } });
    if (!board || board.userId !== req.userId) {
      return res.status(404).json({ error: "Board not found" });
    }

    // Update each image's "order" field to match its new position in the array.
    await Promise.all(
      imageIds.map((imageId: string, index: number) =>
        prisma.boardImage.update({ where: { id: imageId }, data: { order: index } })
      )
    );

    res.json({ success: true });
  } catch (error) {
    console.log("Reorder error:", error);
    res.status(500).json({ error: "Failed to reorder images" });
  }
});

export default router;