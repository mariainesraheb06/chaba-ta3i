// apps/web/src/pages/Journal.tsx
import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { uploadImage } from "../lib/uploadImage";
import GlassCard from "../components/GlassCard";
import GradientButton from "../components/GradientButton";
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

  useEffect(() => {
    async function fetchMoods() {
      try {
        const data = await api.getMoods();
        setEntries(data);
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

  async function handleImageSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files) return;

    setUploading(true);
    try {
      // Upload every selected file in parallel, collect all resulting URLs.
      const urls = await Promise.all(Array.from(files).map((file) => uploadImage(file)));
      setPendingImages((prev) => [...prev, ...urls]);
    } catch (err) {
      console.log("Image upload failed:", err);
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (note.trim() === "") return;

    try {
      const newEntry = await api.createMood(selectedMood, note, pendingImages, selectedEmotions, tags);
      setEntries([newEntry, ...entries]);
      // Reset the form.
      setNote("");
      setSelectedEmotions([]);
      setTags([]);
      setPendingImages([]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save entry");
    }
  }

  return (
    <SlideUp>
      <div className="max-w-xl mx-auto mt-8 p-6">
        <h2 className="text-2xl font-bold font-display text-petal-900 mb-4 text-center">Journal</h2>

        <GlassCard className="mb-6">
          <form onSubmit={handleSubmit}>
            <div className="flex gap-2 mb-3">
              {moods.map((mood) => (
                <button
                  key={mood}
                  type="button"
                  onClick={() => setSelectedMood(mood)}
                  className={`text-2xl p-2 rounded-lg transition ${
                    selectedMood === mood ? "bg-petal-100 ring-2 ring-petal-400" : "bg-gray-100"
                  }`}
                >
                  {mood}
                </button>
              ))}
            </div>

            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="How was today?"
              className="w-full border border-petal-200 rounded-lg p-3 mb-3 bg-white/70 focus:outline-none focus:ring-2 focus:ring-petal-400"
              rows={3}
            />

            <p className="text-xs uppercase tracking-wide text-petal-600 font-medium mb-2">Emotions</p>
            <div className="flex flex-wrap gap-2 mb-3">
              {emotionOptions.map((emotion) => (
                <button
                  key={emotion}
                  type="button"
                  onClick={() => toggleEmotion(emotion)}
                  className={`text-sm px-3 py-1 rounded-full transition ${
                    selectedEmotions.includes(emotion)
                      ? "bg-petal-600 text-white"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {emotion}
                </button>
              ))}
            </div>

            <p className="text-xs uppercase tracking-wide text-petal-600 font-medium mb-2">Tags</p>
            <div className="flex gap-2 mb-2">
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
                className="flex-1 border border-petal-200 rounded-lg p-2 bg-white/70 focus:outline-none focus:ring-2 focus:ring-petal-400"
              />
            </div>
            <div className="flex flex-wrap gap-2 mb-3">
              {tags.map((tag) => (
                <span key={tag} className="text-xs bg-petal-100 text-petal-900 px-2 py-1 rounded-full">
                  #{tag}
                </span>
              ))}
            </div>

            <p className="text-xs uppercase tracking-wide text-petal-600 font-medium mb-2">Photos</p>
            <input type="file" accept="image/*" multiple onChange={handleImageSelect} className="mb-2" />
            {uploading && <p className="text-sm text-gray-400 mb-2">Uploading images...</p>}
            {pendingImages.length > 0 && (
              <div className="flex gap-2 mb-3 flex-wrap">
                {pendingImages.map((url) => (
                  <img key={url} src={url} className="w-16 h-16 object-cover rounded-lg" />
                ))}
              </div>
            )}

            {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

            <GradientButton type="submit" className="w-full">
              Save Entry
            </GradientButton>
          </form>
        </GlassCard>

        {loading ? (
          <p className="text-gray-400 text-center">Loading entries...</p>
        ) : (
          entries.map((entry) => (
            <GlassCard key={entry.id} className="mb-3">
              <div className="flex items-start gap-3">
                <span className="text-2xl">{entry.moodEmoji}</span>
                <div className="flex-1">
                  <p className="text-gray-700">{entry.note}</p>

                  {entry.emotions.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {entry.emotions.map((e) => (
                        <span key={e} className="text-xs bg-petal-100 text-petal-900 px-2 py-0.5 rounded-full">
                          {e}
                        </span>
                      ))}
                    </div>
                  )}

                  {entry.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {entry.tags.map((t) => (
                        <span key={t} className="text-xs text-gray-400">
                          #{t}
                        </span>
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
          ))
        )}
      </div>
    </SlideUp>
  );
}

export default Journal;