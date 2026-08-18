import { Badge } from "@/components/Badge";
import { getFamilies, getStateSummaries, species } from "@/lib/data";

export const metadata = {
  title: "Analytics Dashboard",
  description: "Biodiversity analytics dashboard for provisional Blattodea Indica seed data."
};

function Bar({ label, value, max }: { label: string; value: number; max: number }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3 text-sm">
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
      <div className="h-3 rounded-full bg-ink/10">
        <div className="h-3 rounded-full bg-moss" style={{ width: `${max ? (value / max) * 100 : 0}%` }} />
      </div>
    </div>
  );
}

export default function AnalyticsPage() {
  const familyCounts = getFamilies().map((family) => ({
    label: family,
    value: species.filter((item) => item.taxonomy.family === family).length
  }));
  const stateCounts = getStateSummaries().map((state) => ({ label: state.name, value: state.speciesCount }));
  const maxFamily = Math.max(...familyCounts.map((item) => item.value), 1);
  const maxState = Math.max(...stateCounts.map((item) => item.value), 1);
  const withPhotos = species.filter((item) => item.media.length > 0).length;
  const needingReview = species.filter((item) => item.needsTaxonomicReview).length;

  return (
    <section className="mx-auto max-w-7xl px-5 py-12">
      <div className="mb-8 max-w-3xl">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-clay">Analytics dashboard</p>
        <h1 className="text-4xl font-semibold text-ink md:text-5xl">Biodiversity and data quality</h1>
        <p className="mt-4 text-sm leading-6 text-ink/65">
          These charts answer specific questions about the provisional seed dataset and are intentionally labeled as non-authoritative.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg border border-ink/10 bg-paper p-6">
          <h2 className="text-2xl font-semibold">Species by family</h2>
          <div className="mt-6 space-y-5">
            {familyCounts.map((item) => (
              <Bar key={item.label} label={item.label} value={item.value} max={maxFamily} />
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-ink/10 bg-paper p-6">
          <h2 className="text-2xl font-semibold">Species by state/UT</h2>
          <div className="mt-6 space-y-5">
            {stateCounts.map((item) => (
              <Bar key={item.label} label={item.label} value={item.value} max={maxState} />
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-ink/10 bg-paper p-6">
          <h2 className="text-2xl font-semibold">Pest vs broader biodiversity</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {["Major pest", "Minor/occasional pest", "Non-pest", "Unknown"].map((status) => (
              <div key={status} className="rounded-md border border-ink/10 bg-white/70 p-4">
                <Badge>{status}</Badge>
                <div className="mt-4 text-3xl font-semibold">{species.filter((item) => item.pestStatus === status).length}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-ink/10 bg-paper p-6">
          <h2 className="text-2xl font-semibold">Data quality</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-md border border-ink/10 bg-white/70 p-4">
              <Badge tone="warn">Needs review</Badge>
              <div className="mt-4 text-3xl font-semibold">{needingReview}</div>
              <p className="mt-2 text-sm text-ink/60">Species with taxonomic or evidence review flags</p>
            </div>
            <div className="rounded-md border border-ink/10 bg-white/70 p-4">
              <Badge>Media placeholders</Badge>
              <div className="mt-4 text-3xl font-semibold">{withPhotos}</div>
              <p className="mt-2 text-sm text-ink/60">Records with image slots awaiting verified media</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
