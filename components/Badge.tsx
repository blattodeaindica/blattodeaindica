export function Badge({ children, tone = "neutral" }: { children: React.ReactNode; tone?: "neutral" | "good" | "warn" | "alert" }) {
  const tones = {
    neutral: "border-ink/15 bg-white/70 text-ink",
    good: "border-moss/30 bg-moss/10 text-moss",
    warn: "border-clay/30 bg-clay/10 text-clay",
    alert: "border-red-900/25 bg-red-50 text-red-900"
  };

  return <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${tones[tone]}`}>{children}</span>;
}
