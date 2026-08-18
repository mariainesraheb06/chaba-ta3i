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

  useEffect(() => {
    if (id) {
      fetchBoard(id);
    }
  }, [id]);

  async function fetchBoard(boardId: string) {
    try {
      const data = await api.getBoard(boardId);
      setBoard(data);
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

  if (loading) {
    return <p className="text-center text-gray-400 mt-10">Loading board...</p>;
  }

  if (!board) {
    return <p className="text-center text-red-500 mt-10">Board not found.</p>;
  }

  return (
    <SlideUp>
      <div className="max-w-xl mx-auto mt-8 p-6">
        <Link to="/boards" className="text-sm text-petal-600 mb-3 inline-block">
          ← Back to boards
        </Link>

        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold font-display text-petal-900">{board.name}</h2>
          <div className="flex gap-2">
            <label className="text-sm bg-petal-600 text-white px-4 py-2 rounded-lg cursor-pointer">
              {uploading ? "Uploading..." : "+ Add Photos"}
              <input
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={handleImageUpload}
              />
            </label>
            <button
              onClick={handleDeleteBoard}
              className="text-sm text-red-400 px-3 py-2 rounded-lg hover:bg-red-50"
            >
              Delete Board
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
            {board.images.map((img) => (
              <div key={img.id} className="relative group mb-3 break-inside-avoid">
                <img
                  src={img.imageUrl}
                  onClick={() => setLightboxImage(img.imageUrl)}
                  className="w-full rounded-lg cursor-pointer hover:opacity-90 transition"
                />
                <button
                  onClick={() => handleDeleteImage(img.id)}
                  className="absolute top-1 right-1 bg-black/60 text-white text-xs w-6 h-6 rounded-full opacity-0 group-hover:opacity-100 transition"
                >
                  ×
                </button>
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