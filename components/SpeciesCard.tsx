import Link from "next/link";
import { Badge } from "@/components/Badge";
import type { Species } from "@/lib/types";

export function SpeciesCard({ item }: { item: Species }) {
  return (
    <article className="overflow-hidden rounded-lg border border-ink/10 bg-paper shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft">
      <div
        className="h-44 bg-cover bg-center"
        style={{ backgroundImage: `linear-gradient(rgba(24,33,29,0.08), rgba(24,33,29,0.18)), url(${item.media[0]?.url})` }}
        role="img"
        aria-label={item.media[0]?.alt ?? item.scientificName}
      />
      <div className="p-5">
        <div className="mb-3 flex flex-wrap gap-2">
          <Badge tone={item.taxonomy.infraorder === "Isoptera" ? "good" : "warn"}>
            {item.taxonomy.infraorder === "Isoptera" ? "🪵 Termite" : "🪳 Cockroach"}
          </Badge>
          <Badge tone={item.dataStatus === "Seed provisional" ? "neutral" : "good"}>{item.dataStatus}</Badge>
          <Badge tone={item.pestStatus === "Major pest" ? "alert" : item.pestStatus === "Non-pest" ? "good" : "neutral"}>
            {item.pestStatus}
          </Badge>
        </div>
        <h3 className="text-xl font-semibold italic text-ink">{item.scientificName}</h3>
        <p className="mt-1 text-sm text-ink/60">{item.authority}</p>
        <p className="mt-4 text-sm leading-6 text-ink/75">{item.diagnosticCharacteristics[0]}</p>
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-ink/10 pt-4 text-sm">
          <span className="text-ink/60">
            {item.taxonomy.family} / {item.taxonomy.genus}
          </span>
          <Link href={`/species/${item.slug}`} className="font-semibold text-clay">
            Open record
          </Link>
        </div>
      </div>
    </article>
  );
}
