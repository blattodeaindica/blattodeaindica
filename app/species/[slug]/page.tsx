import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Badge } from "@/components/Badge";
import { getSpeciesBySlug, species } from "@/lib/data";

export function generateStaticParams() {
  return species.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const item = getSpeciesBySlug(resolvedParams.slug);
  if (!item) return {};

  return {
    title: item.scientificName,
    description: `Provisional Blattodea Indica record for ${item.scientificName}: taxonomy, identification, ecology, distribution and data quality.`
  };
}

function Field({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="border-b border-ink/10 py-3">
      <dt className="text-xs font-bold uppercase tracking-[0.18em] text-ink/45">{label}</dt>
      <dd className="mt-1 text-sm leading-6 text-ink/78">{value}</dd>
    </div>
  );
}

export default async function SpeciesDetail({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const item = getSpeciesBySlug(resolvedParams.slug);
  if (!item) notFound();

  return (
    <article>
      <section className="border-b border-ink/10 bg-paper">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 lg:grid-cols-[1fr_420px]">
          <div>
            <div className="mb-4 flex flex-wrap gap-2">
              <Badge tone="warn">{item.dataStatus}</Badge>
              <Badge tone={item.pestStatus === "Major pest" ? "alert" : "neutral"}>{item.pestStatus}</Badge>
              <Badge>{item.originStatus}</Badge>
            </div>
            <p className="text-sm uppercase tracking-[0.22em] text-clay">{item.taxonomy.family} / {item.taxonomy.genus}</p>
            <h1 className="mt-3 text-5xl font-semibold italic text-ink">{item.scientificName}</h1>
            <p className="mt-2 text-lg text-ink/60">{item.authority}</p>
            <p className="mt-6 max-w-3xl text-base leading-8 text-ink/75">{item.humanAssociationNote}</p>
          </div>
          <div
            className="min-h-72 rounded-lg border border-ink/10 bg-cover bg-center shadow-soft"
            style={{ backgroundImage: `url(${item.media[0]?.url})` }}
            role="img"
            aria-label={item.media[0]?.alt}
          />
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-12 lg:grid-cols-[320px_1fr]">
        <aside className="h-fit rounded-lg border border-ink/10 bg-paper p-5">
          <h2 className="text-lg font-semibold">Taxonomy</h2>
          <dl className="mt-4">
            <Field label="Kingdom" value={item.taxonomy.kingdom} />
            <Field label="Phylum" value={item.taxonomy.phylum} />
            <Field label="Class" value={item.taxonomy.className} />
            <Field label="Order" value={item.taxonomy.order} />
            <Field label="Infraorder" value={item.taxonomy.infraorder} />
            <Field label="Superfamily" value={item.taxonomy.superfamily} />
            <Field label="Family" value={item.taxonomy.family} />
            <Field label="Subfamily" value={item.taxonomy.subfamily} />
            <Field label="Genus" value={item.taxonomy.genus} />
            <Field label="Species" value={item.taxonomy.species} />
          </dl>
        </aside>

        <div className="space-y-8">
          <section className="rounded-lg border border-ink/10 bg-paper p-6">
            <h2 className="text-2xl font-semibold">Identification</h2>
            <div className="mt-5 grid gap-6 md:grid-cols-2">
              <dl>
                <Field label="Body length" value={item.bodyLength} />
                <Field label="Coloration" value={item.coloration} />
                <Field label="Wings" value={item.wingCharacteristics} />
                <Field label="Pronotum" value={item.pronotum} />
                <Field label="Antennae" value={item.antennae} />
              </dl>
              <dl>
                <Field label="Sexual dimorphism" value={item.sexualDimorphism} />
                <Field label="Legs" value={item.legs} />
                <Field label="Cerci" value={item.cerci} />
                <Field label="Diagnostic characters" value={item.diagnosticCharacteristics.join("; ")} />
              </dl>
            </div>
          </section>

          <section className="rounded-lg border border-ink/10 bg-paper p-6">
            <h2 className="text-2xl font-semibold">Biology and Ecology</h2>
            <div className="mt-5 grid gap-6 md:grid-cols-2">
              <dl>
                <Field label="Life cycle" value={item.lifeCycle} />
                <Field label="Ootheca" value={item.ootheca} />
                <Field label="Nymph" value={item.nymph} />
                <Field label="Reproduction" value={item.reproduction} />
              </dl>
              <dl>
                <Field label="Diet" value={item.diet} />
                <Field label="Behavior" value={item.behavior} />
                <Field label="Activity period" value={item.activityPeriod} />
                <Field label="Habitat" value={item.habitat.join(", ")} />
              </dl>
            </div>
          </section>

          <section className="rounded-lg border border-ink/10 bg-paper p-6">
            <h2 className="text-2xl font-semibold">Distribution</h2>
            <p className="mt-2 text-sm text-ink/65">No verified records currently available unless explicitly marked Verified.</p>
            <div className="mt-5 grid gap-3">
              {item.distribution.map((record) => (
                <div key={`${record.state}-${record.provenance}`} className="rounded-md border border-ink/10 bg-white/70 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <strong>{record.state}</strong>
                    <Badge tone={record.status === "Verified" ? "good" : "warn"}>{record.status}</Badge>
                  </div>
                  <p className="mt-2 text-sm text-ink/65">{record.provenance}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-lg border border-ink/10 bg-paper p-6">
            <h2 className="text-2xl font-semibold">References and Media Provenance</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {item.references.map((reference) => (
                <div key={reference.title} className="rounded-md border border-ink/10 bg-white/70 p-4 text-sm leading-6">
                  <strong>{reference.title}</strong>
                  <p className="text-ink/60">{reference.note ?? "Needs formal source linkage."}</p>
                </div>
              ))}
              {item.media.map((media) => (
                <div key={media.url} className="rounded-md border border-ink/10 bg-white/70 p-4 text-sm leading-6">
                  <strong>{media.kind}</strong>
                  <p className="text-ink/60">Photographer: {media.photographer}</p>
                  <p className="text-ink/60">License: {media.license}</p>
                  <p className="text-ink/60">Status: {media.verificationStatus}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>
    </article>
  );
}
