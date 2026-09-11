// apps/web/src/pages/Boards.tsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api";
import GlassCard from "../components/GlassCard";
import NeonButton from "../components/NeonButton";
import SlideUp from "../components/SlideUp";

interface Board {
  id: string;
  name: string;
  coverImage: string | null;
}

function Boards() {
  const [boards, setBoards] = useState<Board[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newBoardName, setNewBoardName] = useState("");

  useEffect(() => {
    fetchBoards();
  }, []);

  async function fetchBoards() {
    try {
      const data = await api.getBoards();
      setBoards(data);
    } catch (err) {
      console.log("Failed to load boards:", err);
    } finally {
      setLoading(false);
    }
  }

  async function handleCreateBoard(e: React.FormEvent) {
    e.preventDefault();
    if (newBoardName.trim() === "") return;

    try {
      const newBoard = await api.createBoard(newBoardName);
      setBoards([{ ...newBoard, coverImage: null }, ...boards]);
      setNewBoardName("");
      setShowModal(false);
    } catch (err) {
      console.log("Failed to create board:", err);
    }
  }

  return (
    <SlideUp>
      <div className="max-w-xl mx-auto mt-8 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold font-display text-petal-200">My Boards</h2>
          <NeonButton onClick={() => setShowModal(true)} className="text-sm px-4 py-2">
            + New Board
          </NeonButton>
        </div>

        {loading ? (
          <p className="text-gray-400 text-center">Loading boards...</p>
        ) : boards.length === 0 ? (
          <p className="text-gray-400 text-center py-8">
            No boards yet — create one to start your vision board! ✨
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {boards.map((board) => (
              <Link key={board.id} to={`/boards/${board.id}`}>
                <GlassCard className="p-0 overflow-hidden hover:border-petal-400/40 transition">
                  <div className="h-32 bg-petal-900/10 flex items-center justify-center">
                    {board.coverImage ? (
                      <img src={board.coverImage} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-3xl">🌸</span>
                    )}
                  </div>
                  <p className="p-2 text-sm font-medium text-gray-200 truncate">{board.name}</p>
                </GlassCard>
              </Link>
            ))}
          </div>
        )}
      </div>

      {showModal && (
        <div
          onClick={() => setShowModal(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-6"
        >
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-sm">
            <GlassCard>
              <h3 className="font-display font-semibold text-petal-200 mb-3">New Board</h3>
              <form onSubmit={handleCreateBoard}>
                <input
                  type="text"
                  value={newBoardName}
                  onChange={(e) => setNewBoardName(e.target.value)}
                  placeholder="Board name..."
                  className="w-full border border-white/10 rounded-lg p-2 mb-3 bg-white/5 text-gray-200 placeholder:text-gray-500"
                  autoFocus
                />
                <NeonButton type="submit" className="w-full">
                  Create
                </NeonButton>
              </form>
            </GlassCard>
          </div>
        </div>
      )}
    </SlideUp>
  );
}

export default Boards;