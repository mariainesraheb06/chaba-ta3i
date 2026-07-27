// apps/web/src/components/DailyQuoteWidget.tsx
import GlassCard from "./GlassCard";

const quotes = [
  "Small steps every day lead to big changes.",
  "You are allowed to be both a masterpiece and a work in progress.",
  "Glow from within — the rest follows.",
  "Consistency is the quiet magic behind every glow-up.",
  "Be gentle with yourself. You're doing better than you think.",
];

function DailyQuoteWidget() {
  // Picks a quote based on the day of the year, so it's stable all day
  // but changes daily — no backend needed for this simple version.
  const dayIndex = new Date().getDate() % quotes.length;

  return (
    <GlassCard>
      <p className="text-xs uppercase tracking-wide text-petal-600 font-medium mb-2">
        Today's Quote
      </p>
      <p className="font-display text-lg text-gray-700 italic">"{quotes[dayIndex]}"</p>
    </GlassCard>
  );
}

export default DailyQuoteWidget;