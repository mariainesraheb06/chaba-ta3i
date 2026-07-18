// apps/web/src/pages/Journal.tsx
import { useState } from "react";

interface JournalEntry {
  id: string;
  mood: string;
  note: string;
}

const moods = ["😞", "😐", "🙂", "😄", "🤩"];

function Journal() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [selectedMood, setSelectedMood] = useState("🙂");
  const [note, setNote] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (note.trim() === "") return;

    const newEntry: JournalEntry = {
      id: Date.now().toString(),
      mood: selectedMood,
      note,
    };

    // Adding the newest entry to the FRONT of the array (spread order matters here)
    setEntries([newEntry, ...entries]);
    setNote("");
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

      <div>
        {entries.map((entry) => (
          <div key={entry.id} className="border rounded-lg p-3 mb-2 bg-white">
            <span className="text-xl mr-2">{entry.mood}</span>
            <span className="text-gray-700">{entry.note}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Journal;