// apps/web/src/pages/Profile.tsx
import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { uploadImage } from "../lib/uploadImage";
import GlassCard from "../components/GlassCard";
import SlideUp from "../components/SlideUp";

interface ProfileData {
  id: string;
  name: string;
  email: string;
  avatarUrl: string | null;
  coverUrl: string | null;
  xp: number;
  level: number;
  currentStreak: number;
  longestStreak: number;
}

function Profile() {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [activeDates, setActiveDates] = useState<string[]>([]);
  const [achievements, setAchievements] = useState<any[]>([]);
  const [journalCount, setJournalCount] = useState(0);
  const [uploading, setUploading] = useState<"avatar" | "cover" | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const [profileData, activityData, achievementsData, moodsData] = await Promise.all([
          api.getMe(),
          api.getActivity(),
          api.getAchievements(),
          api.getMoods(),
        ]);
        setProfile(profileData);
        setActiveDates(activityData.activeDates);
        setAchievements(achievementsData);
        setJournalCount(moodsData.length);
      } catch (err) {
        console.log("Failed to load profile:", err);
      }
    }
    fetchData();
  }, []);

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>, type: "avatar" | "cover") {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(type);
    try {
      const url = await uploadImage(file);
      const updated = await api.updateProfile(
        type === "avatar" ? url : undefined,
        type === "cover" ? url : undefined
      );
      setProfile(updated);
    } catch (err) {
      console.log("Failed to update profile image:", err);
    } finally {
      setUploading(null);
    }
  }

  function renderHeatmap() {
    const days: { date: string; active: boolean }[] = [];
    for (let i = 89; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split("T")[0];
      days.push({ date: dateStr, active: activeDates.includes(dateStr) });
    }
    return (
      <div className="grid grid-cols-15 gap-1">
        {days.map((day) => (
          <div
            key={day.date}
            title={day.date}
            className={`w-3 h-3 rounded-sm ${day.active ? "bg-petal-500 shadow-[0_0_4px_rgba(249,90,156,0.6)]" : "bg-white/5"}`}
          />
        ))}
      </div>
    );
  }

  if (!profile) return <p className="text-center text-gray-400 mt-10">Loading profile...</p>;

  return (
    <SlideUp>
      <div className="max-w-xl mx-auto mt-8 p-6">
        <div className="relative h-32 rounded-t-2xl bg-linear-to-r from-petal-900/40 to-magenta/40 overflow-hidden">
          {profile.coverUrl && (
            <img src={profile.coverUrl} className="w-full h-full object-cover" />
          )}
          <label className="absolute bottom-2 right-2 bg-black/60 text-gray-200 text-xs px-2 py-1 rounded-full cursor-pointer">
            {uploading === "cover" ? "Uploading..." : "Change cover"}
            <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, "cover")} />
          </label>
        </div>

        <GlassCard className="rounded-t-none -mt-1 pt-16 relative">
          <div className="absolute -top-12 left-6 w-24 h-24 rounded-full border-4 border-[#0a0a0c] bg-petal-900/30 overflow-hidden">
            {profile.avatarUrl ? (
              <img src={profile.avatarUrl} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-3xl">🌸</div>
            )}
          </div>
          <label className="absolute top-16 left-24 bg-black/60 text-gray-200 text-xs px-2 py-1 rounded-full cursor-pointer">
            {uploading === "avatar" ? "..." : "Edit"}
            <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, "avatar")} />
          </label>

          <h2 className="text-xl font-bold font-display text-petal-200 mt-2">{profile.name}</h2>
          <p className="text-sm text-gray-500 mb-4">{profile.email}</p>

          <div className="grid grid-cols-3 gap-3 mb-6 text-center">
            <div>
              <p className="text-2xl font-bold text-petal-300">{profile.level}</p>
              <p className="text-xs text-gray-500">Level</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-petal-300">{profile.currentStreak}</p>
              <p className="text-xs text-gray-500">Current Streak</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-petal-300">{profile.longestStreak}</p>
              <p className="text-xs text-gray-500">Longest Streak</p>
            </div>
          </div>

          <p className="text-xs uppercase tracking-wide text-petal-400 font-medium mb-2">Activity (last 90 days)</p>
          {renderHeatmap()}

          <div className="mt-6">
            <p className="text-xs uppercase tracking-wide text-petal-400 font-medium mb-2">
              Achievements ({achievements.length})
            </p>
            {achievements.length === 0 ? (
              <p className="text-sm text-gray-500">No achievements unlocked yet — keep going!</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {achievements.map((a) => (
                  <div
                    key={a.id}
                    title={a.achievement.description}
                    className="flex items-center gap-1 bg-petal-600/20 rounded-full px-3 py-1"
                  >
                    <span>{a.achievement.emoji}</span>
                    <span className="text-xs text-petal-200 font-medium">{a.achievement.name}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-4 text-sm text-gray-400">
            📖 {journalCount} journal {journalCount === 1 ? "entry" : "entries"}
          </div>
        </GlassCard>
      </div>
    </SlideUp>
  );
}

export default Profile;