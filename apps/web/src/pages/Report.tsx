// apps/web/src/pages/Report.tsx
import { useEffect, useState } from "react";
import { api } from "../lib/api";
import GlassCard from "../components/GlassCard";
import SlideUp from "../components/SlideUp";

interface PillarScore {
  pillar: string;
  completionRate: number;
  totalCheckIns: number;
}

interface WeeklyReport {
  pillarScores: PillarScore[];
  overallGlowScore: number;
  totalCheckIns: number;
  moodCount: number;
  glowLevel: { level: number; name: string };
}

function Report() {
  const [report, setReport] = useState<WeeklyReport | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchReport() {
      try {
        const data = await api.getWeeklyReport();
        setReport(data);
      } catch (err) {
        console.log("Failed to load report:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchReport();
  }, []);

  if (loading) return <p className="text-center text-gray-400 mt-10">Loading your report...</p>;
  if (!report) return <p className="text-center text-red-500 mt-10">Couldn't load report.</p>;

  return (
    <SlideUp>
      <div className="max-w-xl mx-auto mt-8 p-6">
        <h2 className="text-2xl font-bold font-display text-petal-900 mb-2 text-center">
          Your Weekly Glow Report 🌸
        </h2>
        <p className="text-center text-gray-500 mb-6">Last 7 days</p>

        <GlassCard className="text-center mb-4">
          <div className="text-5xl font-bold font-display bg-linear-to-r from-petal-200 to-petal-900 bg-clip-text text-transparent">
            {report.overallGlowScore}
          </div>
          <p className="text-gray-500">Overall Glow Score</p>
          <p className="text-petal-600 font-medium mt-1">
            Level {report.glowLevel.level} · {report.glowLevel.name}
          </p>
        </GlassCard>

        <GlassCard className="mb-4">
          {report.pillarScores.length === 0 ? (
            <p className="text-gray-400 text-center">No habits logged yet this week.</p>
          ) : (
            report.pillarScores.map((p) => (
              <div key={p.pillar} className="mb-3">
                <div className="flex justify-between text-sm mb-1">
                  <span className="capitalize font-medium">{p.pillar}</span>
                  <span>{p.completionRate}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-linear-to-r from-petal-400 to-petal-900 h-3 rounded-full transition-all"
                    style={{ width: `${p.completionRate}%` }}
                  />
                </div>
              </div>
            ))
          )}
        </GlassCard>

        <p className="text-center text-gray-500 text-sm">
          {report.totalCheckIns} check-ins · {report.moodCount} journal entries this week
        </p>
      </div>
    </SlideUp>
  );
}

export default Report;