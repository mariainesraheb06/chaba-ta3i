// apps/web/src/pages/Journal.tsx
import { useEffect, useState } from "react";
import { api } from "../lib/api";

interface Mood {
  id: string;
  moodEmoji: string;
  note: string;
  date: string;
}

const moods = ["😞", "😐", "🙂", "😄", "🤩"];

function Journal() {
  const [entries, setEntries] = useState<Mood[]>([]);
  const [selectedMood, setSelectedMood] = useState("🙂");
  const [note, setNote] = useState("");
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

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (note.trim() === "") return;

    try {
      const newEntry = await api.createMood(selectedMood, note);
      setEntries([newEntry, ...entries]);
      setNote("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save entry");
    }
  }

  return (
    <div className="max-w-xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-pink-600 mb-4">Journal</h2>

      <form onSubmit={handleSubmit} className="mb-6">
        <div className="flex gap-2 mb-3">
          {moods.map((mood) => (
            <button
              key={mood}
              type="button"
              onClick={() => setSelectedMood(mood)}
              className={`text-2xl p-2 rounded-lg ${
                selectedMood === mood ? "bg-pink-100 ring-2 ring-pink-400" : "bg-gray-100"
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
          className="w-full border rounded-lg p-3 mb-2"
          rows={3}
        />

        <button type="submit" className="bg-pink-600 text-white px-4 py-2 rounded-lg">
          Save Entry
        </button>
      </form>

      {error && <p className="text-red-500 mb-3">{error}</p>}

      {loading ? (
        <p className="text-gray-400">Loading entries...</p>
      ) : (
        entries.map((entry) => (
          <div key={entry.id} className="border rounded-lg p-3 mb-2 bg-white">
            <span className="text-xl mr-2">{entry.moodEmoji}</span>
            <span className="text-gray-700">{entry.note}</span>
          </div>
        ))
      )}
    </div>
  );
}

export default Journal;