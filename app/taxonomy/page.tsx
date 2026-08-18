import Link from "next/link";
import { Badge } from "@/components/Badge";
import { getTaxonomyTree, species } from "@/lib/data";

export const metadata = {
  title: "Taxonomy Explorer",
  description: "Data-driven Blattodea taxonomy explorer for families, genera and seed species represented in Blattodea Indica."
};

export default function TaxonomyPage() {
  const tree = getTaxonomyTree();
  const families = tree.filter((taxon) => taxon.rank === "Family");
  const genera = tree.filter((taxon) => taxon.rank === "Genus");

  return (
    <section className="mx-auto max-w-7xl px-5 py-12">
      <div className="mb-8 max-w-3xl">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-clay">Taxonomy explorer</p>
        <h1 className="text-4xl font-semibold text-ink md:text-5xl">Blattodea to species</h1>
        <p className="mt-4 text-sm leading-6 text-ink/65">
          Taxa are represented as nodes with parent relationships so revisions can be handled by updating data rather than rebuilding pages.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-lg border border-ink/10 bg-paper p-6">
          <h2 className="text-2xl font-semibold">Hierarchy</h2>
          <div className="mt-6 space-y-3">
            {tree.map((taxon) => (
              <div key={taxon.id} className="rounded-md border border-ink/10 bg-white/70 p-4" style={{ marginLeft: `${Math.min(32, (taxon.parentId ? 1 : 0) * 12)}px` }}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-ink/45">{taxon.rank}</span>
                    <div className="mt-1 font-semibold italic">{taxon.name}</div>
                  </div>
                  <Badge>{taxon.speciesCount} species</Badge>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-lg border border-ink/10 bg-paper p-6">
            <h2 className="text-2xl font-semibold">Families</h2>
            <div className="mt-4 grid gap-3">
              {families.map((family) => (
                <div key={family.id} className="rounded-md border border-ink/10 bg-white/70 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <strong>{family.name}</strong>
                    <Badge>{family.speciesCount} seed records</Badge>
                  </div>
                  <p className="mt-2 text-sm text-ink/60">
                    Indian distribution and references should be computed from reviewed species and observation records.
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-lg border border-ink/10 bg-paper p-6">
            <h2 className="text-2xl font-semibold">Genera</h2>
            <div className="mt-4 grid gap-3">
              {genera.map((genus) => (
                <div key={genus.id} className="rounded-md border border-ink/10 bg-white/70 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <strong className="italic">{genus.name}</strong>
                    <Badge>{genus.speciesCount} species</Badge>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {species
                      .filter((item) => item.taxonomy.genus === genus.name)
                      .map((item) => (
                        <Link key={item.slug} href={`/species/${item.slug}`} className="rounded-full border border-ink/10 bg-paper px-3 py-1 text-xs italic">
                          {item.scientificName}
                        </Link>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
