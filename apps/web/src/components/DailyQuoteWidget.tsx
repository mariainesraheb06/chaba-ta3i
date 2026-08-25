// apps/web/src/components/DailyQuoteWidget.tsx
import { useEffect, useState } from "react";
import { api } from "../lib/api";
import GlassCard from "./GlassCard";

function DailyQuoteWidget() {
  const [advice, setAdvice] = useState<string | null>(null);

  useEffect(() => {
    async function fetchAdvice() {
      try {
        const data = await api.getDailyAdvice();
        setAdvice(data.text);
      } catch (err) {
        console.log("Failed to load daily advice:", err);
      }
    }
    fetchAdvice();
  }, []);

  return (
    <GlassCard>
      <p className="text-xs uppercase tracking-wide text-petal-600 font-medium mb-2">
        Today's Advice
      </p>
      <p className="font-display text-lg text-gray-700 italic">
        {advice ? `"${advice}"` : "Loading..."}
      </p>
    </GlassCard>
  );
}

export default DailyQuoteWidget;
