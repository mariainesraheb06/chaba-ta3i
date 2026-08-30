// apps/web/src/pages/Journal.tsx
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { api } from "../lib/api";
import { uploadImage } from "../lib/uploadImage";
import GlassCard from "../components/GlassCard";
import NeonButton from "../components/NeonButton";
import SlideUp from "../components/SlideUp";

interface Mood {
  id: string;
  moodEmoji: string;
  note: string;
  images: string[];
  emotions: string[];
  tags: string[];
  date: string;
}

const moods = ["😞", "😐", "🙂", "😄", "🤩"];
const emotionOptions = ["happy", "grateful", "anxious", "tired", "motivated", "peaceful", "sad", "excited"];

// Groups journal entries by "Month Year" (e.g. "July 2026"), newest month first.
function groupByMonth(entries: Mood[]) {
  const groups: Record<string, Mood[]> = {};
  for (const entry of entries) {
    const d = new Date(entry.date);
    const key = d.toLocaleDateString(undefined, { month: "long", year: "numeric" });
    if (!groups[key]) groups[key] = [];
    groups[key].push(entry);
  }
  return groups;
}

function Journal() {
  const [entries, setEntries] = useState<Mood[]>([]);
  const [selectedMood, setSelectedMood] = useState("🙂");
  const [note, setNote] = useState("");
  const [selectedEmotions, setSelectedEmotions] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [pendingImages, setPendingImages] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [openMonth, setOpenMonth] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);

  useEffect(() => {
    async function fetchMoods() {
      try {
        const data = await api.getMoods();
        setEntries(data);
        // Default-open the most recent month, if any entries exist.
        if (data.length > 0) {
          const firstKey = new Date(data[0].date).toLocaleDateString(undefined, {
            month: "long",
            year: "numeric",
          });
          setOpenMonth(firstKey);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load journal entries");
      } finally {
        setLoading(false);
      }
    }
    fetchMoods();
  }, []);

  function toggleEmotion(emotion: string) {
    setSelectedEmotions((prev) =>
      prev.includes(emotion) ? prev.filter((e) => e !== emotion) : [...prev, emotion]
    );
  }

  function addTag() {
    const trimmed = tagInput.trim();
    if (trimmed && !tags.includes(trimmed)) {
      setTags([...tags, trimmed]);
    }
    setTagInput("");
  }

  async function uploadFiles(files: FileList | File[]) {
    setUploading(true);
    try {
      const urls = await Promise.all(Array.from(files).map((file) => uploadImage(file)));
      setPendingImages((prev) => [...prev, ...urls]);
    } catch (err) {
      console.log("Image upload failed:", err);
    } finally {
      setUploading(false);
    }
  }

  function handleImageSelect(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files) uploadFiles(e.target.files);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files.length > 0) uploadFiles(e.dataTransfer.files);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (note.trim() === "") return;

    try {
      const newEntry = await api.createMood(selectedMood, note, pendingImages, selectedEmotions, tags);
      setEntries([newEntry, ...entries]);
      setNote("");
      setSelectedEmotions([]);
      setTags([]);
      setPendingImages([]);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save entry");
    }
  }

  const grouped = groupByMonth(entries);

  return (
    <SlideUp>
      <div className="max-w-xl mx-auto mt-8 p-6">
        <h2 className="text-2xl font-bold font-display text-petal-200 mb-1 text-center">Your Journal</h2>
        <p className="text-sm text-gray-500 text-center mb-4">A little space for you, every day.</p>

        <GlassCard className="mb-6 relative">
          <AnimatePresence>
            {saved && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="absolute -top-3 left-1/2 -translate-x-1/2 bg-petal-600 text-white text-xs px-3 py-1 rounded-full shadow-[0_0_15px_rgba(249,90,156,0.5)]"
              >
                Your thoughts have been saved ✨
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit}>
            <div className="flex gap-2 mb-3">
              {moods.map((mood) => (
                <motion.button
                  key={mood}
                  type="button"
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedMood(mood)}
                  className={`text-2xl p-2 rounded-lg transition ${
                    selectedMood === mood
                      ? "bg-petal-600/20 ring-2 ring-petal-400 shadow-[0_0_12px_rgba(249,90,156,0.4)]"
                      : "bg-white/5"
                  }`}
                >
                  {mood}
                </motion.button>
              ))}
            </div>

            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="How are you feeling today?"
              className="w-full border border-white/10 rounded-lg p-3 mb-1 bg-white/5 text-gray-200 placeholder:text-gray-500 focus:outline-none focus:ring-1 focus:ring-petal-400/50"
              rows={4}
            />
            <p className="text-xs text-gray-500 mb-3 text-right">{note.length} characters</p>

            <p className="text-xs uppercase tracking-wide text-petal-400 font-medium mb-2">Emotions</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {emotionOptions.map((emotion) => (
                <button
                  key={emotion}
                  type="button"
                  onClick={() => toggleEmotion(emotion)}
                  className={`text-sm px-3 py-1 rounded-full transition ${
                    selectedEmotions.includes(emotion)
                      ? "bg-petal-600 text-white shadow-[0_0_10px_rgba(249,90,156,0.4)]"
                      : "bg-white/5 text-gray-400"
                  }`}
                >
                  {emotion}
                </button>
              ))}
            </div>

            <p className="text-xs uppercase tracking-wide text-petal-400 font-medium mb-2">Tags</p>
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addTag();
                }
              }}
              placeholder="Add a tag and press Enter"
              className="w-full border border-white/10 rounded-lg p-2 mb-2 bg-white/5 text-gray-200 placeholder:text-gray-500 focus:outline-none focus:ring-1 focus:ring-petal-400/50"
            />
            <div className="flex flex-wrap gap-2 mb-4">
              <AnimatePresence>
                {tags.map((tag) => (
                  <motion.span
                    key={tag}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="text-xs bg-petal-600/20 text-petal-200 px-2 py-1 rounded-full"
                  >
                    #{tag}
                  </motion.span>
                ))}
              </AnimatePresence>
            </div>

            <p className="text-xs uppercase tracking-wide text-petal-400 font-medium mb-2">Memories</p>
            <label
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              className={`block border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition mb-3 ${
                dragOver ? "border-petal-400 bg-petal-600/10" : "border-white/10 hover:border-white/20"
              }`}
            >
              <input type="file" accept="image/*" multiple onChange={handleImageSelect} className="hidden" />
              <p className="text-gray-400 text-sm">
                {uploading ? "Uploading..." : "Drag photos here or click to browse"}
              </p>
            </label>
            {pendingImages.length > 0 && (
              <div className="flex gap-2 mb-4 flex-wrap">
                {pendingImages.map((url) => (
                  <img key={url} src={url} className="w-16 h-16 object-cover rounded-lg" />
                ))}
              </div>
            )}

            {error && <p className="text-red-400 text-sm mb-2">{error}</p>}

            <NeonButton type="submit" className="w-full">
              Save Entry
            </NeonButton>
          </form>
        </GlassCard>

        {loading ? (
          <p className="text-gray-400 text-center">Loading entries...</p>
        ) : entries.length === 0 ? (
          <GlassCard>
            <p className="text-gray-400 text-center py-8">Your story starts here 🌸<br />No memories yet.</p>
          </GlassCard>
        ) : (
          Object.entries(grouped).map(([month, monthEntries]) => (
            <div key={month} className="mb-3">
              <button
                onClick={() => setOpenMonth(openMonth === month ? null : month)}
                className="w-full flex items-center justify-between px-1 py-2 text-left"
              >
                <span className="text-sm font-semibold text-petal-300">{month}</span>
                <span className="text-xs text-gray-500">
                  {monthEntries.length} {monthEntries.length === 1 ? "entry" : "entries"} · {openMonth === month ? "▾" : "▸"}
                </span>
              </button>

              <AnimatePresence>
                {openMonth === month && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    {monthEntries.map((entry) => (
                      <GlassCard key={entry.id} className="mb-3">
                        <div className="flex items-start gap-3">
                          <span className="text-2xl">{entry.moodEmoji}</span>
                          <div className="flex-1">
                            <p className="text-xs text-gray-500 mb-1">
                              {new Date(entry.date).toLocaleDateString(undefined, { day: "numeric", month: "short" })}
                            </p>
                            <p className="text-gray-200">{entry.note}</p>

                            {entry.emotions.length > 0 && (
                              <div className="flex flex-wrap gap-1 mt-2">
                                {entry.emotions.map((e) => (
                                  <span key={e} className="text-xs bg-petal-600/20 text-petal-200 px-2 py-0.5 rounded-full">
                                    {e}
                                  </span>
                                ))}
                              </div>
                            )}

                            {entry.tags.length > 0 && (
                              <div className="flex flex-wrap gap-1 mt-1">
                                {entry.tags.map((t) => (
                                  <span key={t} className="text-xs text-gray-500">#{t}</span>
                                ))}
                              </div>
                            )}

                            {entry.images.length > 0 && (
                              <div className="flex gap-2 mt-2 flex-wrap">
                                {entry.images.map((url) => (
                                  <img key={url} src={url} className="w-20 h-20 object-cover rounded-lg" />
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </GlassCard>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))
        )}
      </div>
    </SlideUp>
  );
}

export default Journal;