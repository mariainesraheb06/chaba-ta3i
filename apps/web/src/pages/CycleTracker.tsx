// apps/web/src/pages/CycleTracker.tsx
import { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { api } from "../lib/api";
import GlassCard from "../components/GlassCard";
import NeonButton from "../components/NeonButton";
import SlideUp from "../components/SlideUp";

interface CycleStatus {
  currentPhase: string;
  phaseInfo: {
    name: string;
    dayRange: string;
    mood: string;
    energy: string;
    symptoms: string[];
    recommendedFoods: string[];
    recommendedWorkouts: string[];
    selfCare: string[];
  };
  cycleDay: number;
  predictedNextPeriod: string;
  fertileWindowStart: string;
  fertileWindowEnd: string;
  averageCycleLength: number;
}

interface CycleLog {
  id: string;
  periodStartDate: string;
}

function calculateCycleLengths(history: CycleLog[]) {
  const chronological = [...history].reverse();
  const lengths: { period: string; length: number }[] = [];

  for (let i = 1; i < chronological.length; i++) {
    const days = Math.round(
      (new Date(chronological[i].periodStartDate).getTime() -
        new Date(chronological[i - 1].periodStartDate).getTime()) /
        (1000 * 60 * 60 * 24)
    );
    lengths.push({
      period: new Date(chronological[i].periodStartDate).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
      }),
      length: days,
    });
  }

  return lengths;
}

function CycleTracker() {
  const [status, setStatus] = useState<CycleStatus | null>(null);
  const [history, setHistory] = useState<CycleLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [logging, setLogging] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const [statusData, historyData] = await Promise.all([
        api.getCycleStatus(),
        api.getCycleHistory(),
      ]);
      setStatus(statusData);
      setHistory(historyData);
    } catch (err) {
      console.log("Failed to load cycle data:", err);
    } finally {
      setLoading(false);
    }
  }

  async function handleLogPeriod() {
    setLogging(true);
    try {
      const today = new Date().toISOString().split("T")[0];
      await api.logPeriod(today);
      await fetchData();
    } catch (err) {
      console.log("Failed to log period:", err);
    } finally {
      setLogging(false);
    }
  }

  if (loading) return <p className="text-center text-gray-400 mt-10">Loading cycle data...</p>;

  return (
    <SlideUp>
      <div className="max-w-xl mx-auto mt-8 p-6">
        <h2 className="text-2xl font-bold font-display text-petal-200 mb-2 text-center">
          Cycle Tracker
        </h2>

        <p className="text-xs text-gray-500 text-center mb-4 px-4">
          Predictions are estimates based on your logged data, not medical advice. If you have concerns about your cycle, please consult a doctor.
        </p>

        <GlassCard className="mb-4 text-center">
          <NeonButton onClick={handleLogPeriod} disabled={logging}>
            {logging ? "Logging..." : "Log Period Start Today"}
          </NeonButton>
        </GlassCard>

        {!status ? (
          <GlassCard>
            <p className="text-gray-400 text-center py-6">
              Log your first period above to see your cycle predictions and phase info. 🌸
            </p>
          </GlassCard>
        ) : (
          <>
            <GlassCard className="mb-4 text-center">
              <p className="text-xs uppercase tracking-wide text-petal-400 font-medium mb-1">
                Current Phase — Day {status.cycleDay}
              </p>
              <p className="text-2xl font-bold font-display text-petal-200">{status.phaseInfo.name}</p>
              <p className="text-sm text-gray-400 mt-1">{status.phaseInfo.mood}</p>
            </GlassCard>

            <GlassCard className="mb-4">
              <p className="text-xs uppercase tracking-wide text-petal-400 font-medium mb-2">
                Expect This Phase
              </p>

              <div className="mb-3">
                <p className="text-xs text-gray-500 mb-1">Energy Level</p>
                <p className="text-sm text-gray-300">{status.phaseInfo.energy}</p>
              </div>

              <div className="mb-3">
                <p className="text-xs text-gray-500 mb-1">Common Symptoms</p>
                <div className="flex flex-wrap gap-1">
                  {status.phaseInfo.symptoms.map((s) => (
                    <span key={s} className="text-xs bg-petal-600/20 text-petal-200 px-2 py-1 rounded-full">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-3">
                <p className="text-xs text-gray-500 mb-1">Recommended Foods</p>
                <p className="text-sm text-gray-300">{status.phaseInfo.recommendedFoods.join(", ")}</p>
              </div>

              <div className="mb-3">
                <p className="text-xs text-gray-500 mb-1">Recommended Workouts</p>
                <p className="text-sm text-gray-300">{status.phaseInfo.recommendedWorkouts.join(", ")}</p>
              </div>

              <div>
                <p className="text-xs text-gray-500 mb-1">Self-Care Ideas</p>
                <p className="text-sm text-gray-300">{status.phaseInfo.selfCare.join(", ")}</p>
              </div>
            </GlassCard>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <GlassCard className="text-center">
                <p className="text-xs text-gray-500 mb-1">Next Period (predicted)</p>
                <p className="font-semibold text-petal-300">{status.predictedNextPeriod}</p>
              </GlassCard>
              <GlassCard className="text-center">
                <p className="text-xs text-gray-500 mb-1">Fertile Window</p>
                <p className="font-semibold text-petal-300 text-sm">
                  {status.fertileWindowStart} – {status.fertileWindowEnd}
                </p>
              </GlassCard>
            </div>

            <GlassCard className="mb-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Average Cycle Length</p>
              <p className="text-xl font-bold text-petal-300">{status.averageCycleLength} days</p>
            </GlassCard>

            {history.length >= 2 && (
              <GlassCard className="mb-4">
                <p className="text-xs uppercase tracking-wide text-petal-400 font-medium mb-3">
                  Cycle Length Over Time
                </p>
                <ResponsiveContainer width="100%" height={150}>
                  <LineChart data={calculateCycleLengths(history)}>
                    <XAxis dataKey="period" tick={{ fontSize: 10, fill: "#9ca3af" }} />
                    <YAxis tick={{ fontSize: 10, fill: "#9ca3af" }} />
                    <Tooltip contentStyle={{ background: "#18181b", border: "1px solid rgba(255,255,255,0.1)" }} />
                    <Line type="monotone" dataKey="length" stroke="#F95A9C" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </GlassCard>
            )}
          </>
        )}

        {history.length > 0 && (
          <GlassCard>
            <p className="text-xs uppercase tracking-wide text-petal-400 font-medium mb-2">
              Logged Periods
            </p>
            {history.map((log) => (
              <p key={log.id} className="text-sm text-gray-400">
                {new Date(log.periodStartDate).toLocaleDateString()}
              </p>
            ))}
          </GlassCard>
        )}
      </div>
    </SlideUp>
  );
}

export default CycleTracker;