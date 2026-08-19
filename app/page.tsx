import Link from "next/link";
import { ArrowRight, Database, Microscope, ShieldCheck } from "lucide-react";
import { Section } from "@/components/Section";
import { StatGrid } from "@/components/StatGrid";
import { SpeciesCard } from "@/components/SpeciesCard";
import { getStats, platformNotice, species } from "@/lib/data";

export default function Home() {
  const stats = getStats();
  const cockroachesPreview = species.filter((item) => item.taxonomy.infraorder !== "Isoptera").slice(0, 6);
  const termitesPreview = species.filter((item) => item.taxonomy.infraorder === "Isoptera").slice(0, 6);

  return (
    <>
      <section className="specimen-grid border-b border-ink/10">
        <div className="mx-auto grid min-h-[calc(100vh-88px)] max-w-7xl items-center gap-10 px-5 py-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-clay">Indian Blattodea biodiversity database</p>
            <h1 className="max-w-4xl text-5xl font-semibold tracking-normal text-ink md:text-7xl">
              Explore India&apos;s Cockroach & Termite Diversity
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/75">
              Blattodea Indica documents taxonomy, distribution, ecology, identification characters and evidence quality for
              cockroaches and termites found across India.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/species" className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper">
                Explore Species <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/analytics" className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper px-5 py-3 text-sm font-semibold text-ink">
                View Analytics
              </Link>
            </div>
            <p className="mt-6 max-w-2xl text-sm leading-6 text-ink/60">{platformNotice}</p>
          </div>
          <div className="rounded-lg border border-ink/10 bg-paper/90 p-5 shadow-soft">
            <div className="aspect-[4/3] rounded-md bg-[url('https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center" />
            <div className="grid gap-3 pt-5 sm:grid-cols-3">
              {[
                { icon: Database, label: "Database-first" },
                { icon: Microscope, label: "Taxonomy-led" },
                { icon: ShieldCheck, label: "Evidence-aware" }
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="rounded-md border border-ink/10 bg-white/70 p-3 text-sm font-semibold">
                    <Icon className="mb-2 h-5 w-5 text-moss" />
                    {item.label}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <Section eyebrow="Provisional scientific statistics" title="Dataset coverage vs. Actual Indian Fauna">
        <div className="grid gap-6 md:grid-cols-2 mb-8">
          <div className="rounded-lg border border-ink/10 bg-paper p-6">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-clay mb-4">India Recorded Diversity (Literature)</h3>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { label: "Cockroach Species", value: stats.literatureCockroaches, note: "Gupta & Chandra (2019)" },
                { label: "Termite Species", value: stats.literatureTermites, note: "Baraik et al. (2024)" },
                { label: "Total Blattodea", value: stats.literatureTotal, note: "Combined Indian fauna" }
              ].map((stat) => (
                <div key={stat.label} className="rounded-md border border-ink/10 bg-white/70 p-4">
                  <div className="text-3xl font-semibold text-ink">{stat.value}</div>
                  <div className="mt-2 text-xs font-semibold text-ink/75">{stat.label}</div>
                  <div className="mt-1 text-[10px] text-ink/50">{stat.note}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-lg border border-ink/10 bg-paper p-6">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-moss mb-4">Provisional Seed Dataset Coverage</h3>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { label: "Species Seeded", value: stats.species, note: `${((stats.species / stats.literatureTotal) * 100).toFixed(1)}% of total fauna` },
                { label: "Genera Seeded", value: stats.genera, note: "Represented groups" },
                { label: "Families Seeded", value: stats.families, note: "Seeded families" }
              ].map((stat) => (
                <div key={stat.label} className="rounded-md border border-ink/10 bg-white/70 p-4">
                  <div className="text-3xl font-semibold text-ink">{stat.value}</div>
                  <div className="mt-2 text-xs font-semibold text-ink/75">{stat.label}</div>
                  <div className="mt-1 text-[10px] text-ink/50">{stat.note}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <StatGrid
          stats={[
            { label: "States/UTs with seed records", value: stats.states, note: "Absence never means absence of species" },
            { label: "Pest species in seed data", value: stats.pestSpecies, note: "Clearly separated from non-pest biodiversity" },
            { label: "Endemic species in seed data", value: stats.endemicSpecies, note: "Dominos are southern peninsular endemics" },
            { label: "Verified observations", value: stats.verifiedObservations, note: "Observation review is scaffolded" }
          ]}
        />
      </Section>

      <Section eyebrow="Database overview" title="Featured species records">
        <div className="mb-12">
          <div className="mb-6 flex items-center justify-between border-b border-ink/10 pb-3">
            <div className="flex items-center gap-3">
              <h3 className="text-2xl font-bold text-ink">🪳 Cockroaches</h3>
              <span className="rounded-full bg-clay/10 px-2.5 py-0.5 text-xs font-semibold text-clay">
                {species.filter((item) => item.taxonomy.infraorder !== "Isoptera").length} species total
              </span>
            </div>
            <Link href="/species" className="text-sm font-semibold text-clay hover:underline">
              View all cockroaches →
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {cockroachesPreview.map((item) => (
              <SpeciesCard item={item} key={item.slug} />
            ))}
          </div>
        </div>

        <div>
          <div className="mb-6 flex items-center justify-between border-b border-ink/10 pb-3">
            <div className="flex items-center gap-3">
              <h3 className="text-2xl font-bold text-ink">🪵 Termites</h3>
              <span className="rounded-full bg-moss/10 px-2.5 py-0.5 text-xs font-semibold text-moss">
                {species.filter((item) => item.taxonomy.infraorder === "Isoptera").length} species total
              </span>
            </div>
            <Link href="/species" className="text-sm font-semibold text-moss hover:underline">
              View all termites →
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {termitesPreview.map((item) => (
              <SpeciesCard item={item} key={item.slug} />
            ))}
          </div>
        </div>
      </Section>

      <Section eyebrow="Scientific philosophy" title="Most cockroach species are not household pests">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            "Forest, leaf-litter, soil, cave and wood-associated cockroaches belong in the same database as urban pest species.",
            "Every distribution statement should carry provenance and review status, especially for state-level records.",
            "Identification results should return possible species with confidence and evidence, not unsupported certainty."
          ].map((text) => (
            <div className="rounded-lg border border-ink/10 bg-paper p-6 text-sm leading-7 text-ink/75" key={text}>
              {text}
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
