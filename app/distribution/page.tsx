import Link from "next/link";
import { Badge } from "@/components/Badge";
import { getStateSummaries } from "@/lib/data";

export const metadata = {
  title: "Distribution Explorer",
  description: "State-level seed distribution explorer for Indian cockroach records with verification-aware wording."
};

export default function DistributionPage() {
  const states = getStateSummaries();
  const maxCount = Math.max(...states.map((state) => state.speciesCount), 1);

  return (
    <section className="mx-auto max-w-7xl px-5 py-12">
      <div className="mb-8 max-w-3xl">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-clay">Distribution explorer</p>
        <h1 className="text-4xl font-semibold text-ink md:text-5xl">State-level biodiversity records</h1>
        <p className="mt-4 text-sm leading-6 text-ink/65">
          No verified records currently available unless marked. Absence of a record must never be interpreted as absence of a species.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[420px_1fr]">
        <div className="rounded-lg border border-ink/10 bg-paper p-6">
          <h2 className="text-2xl font-semibold">India record density</h2>
          <div className="mt-6 grid grid-cols-3 gap-3">
            {states.map((state) => {
              const opacity = 0.18 + (state.speciesCount / maxCount) * 0.72;
              return (
                <div
                  key={state.slug}
                  className="map-cell flex aspect-square items-center justify-center bg-moss text-center text-xs font-semibold text-paper"
                  style={{ opacity }}
                  title={`${state.name}: ${state.speciesCount} seed records`}
                >
                  {state.name.split(" ")[0]}
                </div>
              );
            })}
          </div>
          <p className="mt-5 text-sm leading-6 text-ink/60">
            This is a provisional density tile map for the seed database. A geographic India map layer can replace it when verified
            coordinates and boundaries are connected.
          </p>
        </div>

        <div className="grid gap-4">
          {states.map((state) => (
            <article key={state.slug} className="rounded-lg border border-ink/10 bg-paper p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-ink/45">{state.region}</p>
                  <h2 className="mt-1 text-2xl font-semibold">{state.name}</h2>
                </div>
                <div className="flex gap-2">
                  <Badge>{state.speciesCount} species</Badge>
                  <Badge>{state.generaCount} genera</Badge>
                  <Badge>{state.familiesCount} families</Badge>
                </div>
              </div>
              {state.records.length ? (
                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  {state.records.map(({ species: item, record }) => (
                    <Link key={`${item.slug}-${state.slug}`} href={`/species/${item.slug}`} className="rounded-md border border-ink/10 bg-white/70 p-4">
                      <div className="flex items-center justify-between gap-2">
                        <strong className="italic">{item.scientificName}</strong>
                        <Badge tone={record.status === "Verified" ? "good" : "warn"}>{record.status}</Badge>
                      </div>
                      <p className="mt-2 text-sm text-ink/60">{record.provenance}</p>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="mt-4 rounded-md border border-ink/10 bg-white/70 p-4 text-sm text-ink/65">No verified records currently available.</p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
