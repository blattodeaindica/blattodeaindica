export function StatGrid({ stats }: { stats: Array<{ label: string; value: string | number; note?: string }> }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="rounded-lg border border-ink/10 bg-paper p-5 shadow-sm">
          <div className="text-3xl font-semibold text-ink">{stat.value}</div>
          <div className="mt-2 text-sm font-medium text-ink/75">{stat.label}</div>
          {stat.note ? <div className="mt-2 text-xs leading-5 text-ink/55">{stat.note}</div> : null}
        </div>
      ))}
    </div>
  );
}
