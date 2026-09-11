// apps/web/src/pages/BoardDetail.tsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../lib/api";
import { uploadImage } from "../lib/uploadImage";
import GlassCard from "../components/GlassCard";
import SlideUp from "../components/SlideUp";
import ImageLightbox from "../components/ImageLightbox";

interface BoardImage {
  id: string;
  imageUrl: string;
  order: number;
}

interface Board {
  id: string;
  name: string;
  images: BoardImage[];
}

function BoardDetail() {
  const { id } = useParams<{ id: string }>();
  const [board, setBoard] = useState<Board | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [isEditingName, setIsEditingName] = useState(false);
  const [nameInput, setNameInput] = useState("");

  useEffect(() => {
    if (id) {
      fetchBoard(id);
    }
  }, [id]);

  async function fetchBoard(boardId: string) {
    try {
      const data = await api.getBoard(boardId);
      setBoard(data);
      setNameInput(data.name);
    } catch (err) {
      console.log("Failed to load board:", err);
    } finally {
      setLoading(false);
    }
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || !id) return;

    setUploading(true);
    try {
      for (const file of Array.from(files)) {
        const url = await uploadImage(file);
        const newImage = await api.addBoardImage(id, url);
        setBoard((prev) => (prev ? { ...prev, images: [...prev.images, newImage] } : prev));
      }
    } catch (err) {
      console.log("Failed to add image:", err);
    } finally {
      setUploading(false);
    }
  }

  async function handleDeleteImage(imageId: string) {
    if (!confirm("Delete this image?")) return;
    try {
      await api.deleteBoardImage(imageId);
      setBoard((prev) =>
        prev ? { ...prev, images: prev.images.filter((img) => img.id !== imageId) } : prev
      );
    } catch (err) {
      console.log("Failed to delete image:", err);
    }
  }

  async function handleDeleteBoard() {
    if (!board || !confirm(`Delete the entire board "${board.name}"? This cannot be undone.`)) return;
    try {
      await api.deleteBoard(board.id);
      window.location.href = "/boards";
    } catch (err) {
      console.log("Failed to delete board:", err);
    }
  }

  async function handleRename() {
    if (!board || nameInput.trim() === "") return;
    try {
      await api.renameBoard(board.id, nameInput);
      setBoard({ ...board, name: nameInput });
      setIsEditingName(false);
    } catch (err) {
      console.log("Failed to rename board:", err);
    }
  }

  // Reuses the existing reorder endpoint: moving an image to position 0
  // effectively makes it the board's cover (Boards.tsx uses the first image as cover).
  async function handleSetCover(imageId: string) {
    if (!board) return;
    const reordered = [imageId, ...board.images.filter((img) => img.id !== imageId).map((img) => img.id)];
    try {
      await api.reorderBoardImages(board.id, reordered);
      const newOrder = reordered
        .map((rid, idx) => {
          const img = board.images.find((i) => i.id === rid);
          return img ? { ...img, order: idx } : null;
        })
        .filter(Boolean) as BoardImage[];
      setBoard({ ...board, images: newOrder });
    } catch (err) {
      console.log("Failed to set cover:", err);
    }
  }

  if (loading) {
    return <p className="text-center text-gray-400 mt-10">Loading board...</p>;
  }

  if (!board) {
    return <p className="text-center text-red-400 mt-10">Board not found.</p>;
  }

  return (
    <SlideUp>
      <div className="max-w-xl mx-auto mt-8 p-6">
        <Link to="/boards" className="text-sm text-petal-400 mb-3 inline-block">
          ← Back to boards
        </Link>

        <div className="flex items-center justify-between mb-4 gap-2">
          {isEditingName ? (
            <div className="flex gap-2 flex-1">
              <input
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleRename()}
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-2 py-1 text-gray-200"
                autoFocus
              />
              <button onClick={handleRename} className="text-xs text-petal-300">Save</button>
            </div>
          ) : (
            <h2
              onClick={() => setIsEditingName(true)}
              className="text-2xl font-bold font-display text-petal-200 cursor-pointer hover:text-petal-100"
              title="Click to rename"
            >
              {board.name} <span className="text-xs text-gray-500">✎</span>
            </h2>
          )}
          <div className="flex gap-2 shrink-0">
            <label className="text-sm bg-petal-600 text-white px-4 py-2 rounded-lg cursor-pointer whitespace-nowrap">
              {uploading ? "Uploading..." : "+ Add"}
              <input type="file" accept="image/*" multiple className="hidden" onChange={handleImageUpload} />
            </label>
            <button onClick={handleDeleteBoard} className="text-sm text-red-400 px-3 py-2 rounded-lg hover:bg-red-500/10">
              Delete
            </button>
          </div>
        </div>

        {board.images.length === 0 ? (
          <GlassCard>
            <p className="text-gray-400 text-center py-8">
              No images yet — add your first photo to this board! 📌
            </p>
          </GlassCard>
        ) : (
          <div className="columns-2 gap-3">
            {board.images.map((img, idx) => (
              <div key={img.id} className="relative group mb-3 break-inside-avoid">
                <img
                  src={img.imageUrl}
                  onClick={() => setLightboxImage(img.imageUrl)}
                  className="w-full rounded-lg cursor-pointer hover:opacity-90 transition"
                />
                {idx === 0 && (
                  <span className="absolute bottom-1 left-1 bg-petal-600 text-white text-[10px] px-2 py-0.5 rounded-full">
                    Cover
                  </span>
                )}
                <div className="absolute top-1 right-1 flex gap-1 opacity-0 group-hover:opacity-100 transition">
                  {idx !== 0 && (
                    <button
                      onClick={() => handleSetCover(img.id)}
                      className="bg-black/60 text-white text-[10px] px-1.5 py-1 rounded-full"
                    >
                      Set cover
                    </button>
                  )}
                  <button
                    onClick={() => handleDeleteImage(img.id)}
                    className="bg-black/60 text-white text-xs w-6 h-6 rounded-full"
                  >
                    ×
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <ImageLightbox imageUrl={lightboxImage} onClose={() => setLightboxImage(null)} />
    </SlideUp>
  );
}

export default BoardDetail;