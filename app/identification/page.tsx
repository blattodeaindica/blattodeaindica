import Link from "next/link";
import { Badge } from "@/components/Badge";
import { species } from "@/lib/data";

export const metadata = {
  title: "Identification Workflow",
  description: "A structured, evidence-aware identification workflow returning possible cockroach species rather than definitive claims."
};

export default async function IdentificationPage({
  searchParams
}: {
  searchParams: Promise<{ size?: string; habitat?: string; wings?: string; region?: string }>;
}) {
  const params = await searchParams;
  const size = params.size ?? "";
  const habitat = params.habitat ?? "";
  const wings = params.wings ?? "";
  const region = params.region ?? "";

  const candidates = species.filter((item) => {
    const habitatMatch = habitat ? item.habitat.some((entry) => entry.toLowerCase().includes(habitat.toLowerCase())) : true;
    const wingMatch = wings ? item.wingCharacteristics.toLowerCase().includes(wings.toLowerCase()) : true;
    const regionMatch = region ? item.distribution.some((record) => record.region === region || record.state === region) : true;
    const sizeMatch = size ? item.bodyLength.toLowerCase().includes(size.toLowerCase()) || item.scientificName === "Unknown" : true;
    return habitatMatch && wingMatch && regionMatch && sizeMatch;
  });

  return (
    <section className="mx-auto max-w-7xl px-5 py-12">
      <div className="mb-8 max-w-3xl">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-clay">Identification</p>
        <h1 className="text-4xl font-semibold text-ink md:text-5xl">Structured possible-species workflow</h1>
        <p className="mt-4 text-sm leading-6 text-ink/65">
          This tool is intentionally cautious. It narrows provisional candidates and never claims definitive identification without expert review.
        </p>
      </div>
      <form className="grid gap-4 rounded-lg border border-ink/10 bg-paper p-5 md:grid-cols-4">
        <select name="size" defaultValue={size} className="rounded-md border border-ink/15 bg-white px-4 py-3 text-sm">
          <option value="">Any size</option>
          <option value="11">Small, about 10-16 mm</option>
          <option value="30">Large, about 30-40 mm</option>
          <option value="Needs verification">Unknown size</option>
        </select>
        <select name="habitat" defaultValue={habitat} className="rounded-md border border-ink/15 bg-white px-4 py-3 text-sm">
          <option value="">Any habitat</option>
          <option value="Kitchens">Indoor kitchens</option>
          <option value="Urban">Urban buildings</option>
          <option value="Soil">Soil or leaf litter</option>
          <option value="Greenhouses">Greenhouses</option>
        </select>
        <select name="wings" defaultValue={wings} className="rounded-md border border-ink/15 bg-white px-4 py-3 text-sm">
          <option value="">Any wing state</option>
          <option value="Fully winged">Fully winged</option>
          <option value="winged">Wings present</option>
        </select>
        <select name="region" defaultValue={region} className="rounded-md border border-ink/15 bg-white px-4 py-3 text-sm">
          <option value="">Any region</option>
          <option>North India</option>
          <option>South India</option>
          <option>West India</option>
          <option>East India</option>
          <option>Islands</option>
        </select>
        <button className="rounded-md bg-ink px-5 py-3 text-sm font-semibold text-paper md:col-span-4">Find possible species</button>
      </form>

      <div className="mt-8 grid gap-4">
        {candidates.map((item) => (
          <Link href={`/species/${item.slug}`} key={item.slug} className="rounded-lg border border-ink/10 bg-paper p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-2xl font-semibold italic">{item.scientificName}</h2>
                <p className="mt-1 text-sm text-ink/60">{item.diagnosticCharacteristics.join("; ")}</p>
              </div>
              <Badge tone="warn">Possible match only</Badge>
            </div>
          </Link>
        ))}
        {candidates.length === 0 ? (
          <p className="rounded-lg border border-ink/10 bg-paper p-6 text-sm text-ink/70">
            No possible seed candidates currently available. This does not rule out any species.
          </p>
        ) : null}
      </div>
    </section>
  );
}
