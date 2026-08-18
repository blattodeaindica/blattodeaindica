import Link from "next/link";
import { ArrowRight, Database, Microscope, ShieldCheck } from "lucide-react";
import { Section } from "@/components/Section";
import { StatGrid } from "@/components/StatGrid";
import { SpeciesCard } from "@/components/SpeciesCard";
import { getStats, platformNotice, species } from "@/lib/data";

export default function Home() {
  const stats = getStats();

  return (
    <>
      <section className="specimen-grid border-b border-ink/10">
        <div className="mx-auto grid min-h-[calc(100vh-88px)] max-w-7xl items-center gap-10 px-5 py-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-clay">Indian Blattodea biodiversity database</p>
            <h1 className="max-w-4xl text-5xl font-semibold tracking-normal text-ink md:text-7xl">
              Explore India&apos;s Cockroach Diversity
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/75">
              Blattodea Indica documents taxonomy, distribution, ecology, identification characters and evidence quality for
              cockroaches found across India.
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

      <Section eyebrow="Provisional scientific statistics" title="A measurable platform, not a static brochure">
        <StatGrid
          stats={[
            { label: "Known species in seed dataset", value: stats.species, note: "Not a complete Indian fauna count" },
            { label: "Genera represented", value: stats.genera, note: "From provisional seed records" },
            { label: "Families represented", value: stats.families, note: "Taxonomy designed for revision" },
            { label: "States/UTs with seed records", value: stats.states, note: "Absence never means absence of species" },
            { label: "Pest species", value: stats.pestSpecies, note: "Clearly separated from non-pest biodiversity" },
            { label: "Endemic species", value: stats.endemicSpecies, note: "No endemic claims in seed data" },
            { label: "Verified observations", value: stats.verifiedObservations, note: "Observation workflow is scaffolded" }
          ]}
        />
      </Section>

      <Section eyebrow="Seed records" title="Species records with provenance flags">
        <div className="grid gap-5 md:grid-cols-3">
          {species.map((item) => (
            <SpeciesCard item={item} key={item.slug} />
          ))}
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
