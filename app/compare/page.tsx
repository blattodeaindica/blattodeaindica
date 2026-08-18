import Link from "next/link";
import { species } from "@/lib/data";

export const metadata = {
  title: "Species Comparison",
  description: "Compare provisional Blattodea Indica species records across diagnostic, ecological and human association fields."
};

export default async function ComparePage({ searchParams }: { searchParams: Promise<{ a?: string; b?: string }> }) {
  const params = await searchParams;
  const first = species.find((item) => item.slug === (params.a ?? "periplaneta-americana")) ?? species[0];
  const second = species.find((item) => item.slug === (params.b ?? "blattella-germanica")) ?? species[1] ?? species[0];
  const rows = [
    ["Size", first.bodyLength, second.bodyLength],
    ["Color", first.coloration, second.coloration],
    ["Wings", first.wingCharacteristics, second.wingCharacteristics],
    ["Pronotum", first.pronotum, second.pronotum],
    ["Habitat", first.habitat.join(", "), second.habitat.join(", ")],
    ["Distribution", first.distribution.map((record) => record.state).join(", "), second.distribution.map((record) => record.state).join(", ")],
    ["Diet", first.diet, second.diet],
    ["Life cycle", first.lifeCycle, second.lifeCycle],
    ["Pest status", first.pestStatus, second.pestStatus],
    ["Diagnostic features", first.diagnosticCharacteristics.join("; "), second.diagnosticCharacteristics.join("; ")]
  ];

  return (
    <section className="mx-auto max-w-7xl px-5 py-12">
      <div className="mb-8 max-w-3xl">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-clay">Species comparison</p>
        <h1 className="text-4xl font-semibold text-ink md:text-5xl">Compare diagnostic records</h1>
        <p className="mt-4 text-sm leading-6 text-ink/65">
          Useful for separating common pest species while preserving uncertainty and provisional data labels.
        </p>
      </div>
      <form className="mb-8 grid gap-3 rounded-lg border border-ink/10 bg-paper p-4 md:grid-cols-[1fr_1fr_auto]">
        {["a", "b"].map((name, index) => (
          <select
            key={name}
            name={name}
            defaultValue={index === 0 ? first.slug : second.slug}
            className="rounded-md border border-ink/15 bg-white px-4 py-3 text-sm"
          >
            {species.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.scientificName}
              </option>
            ))}
          </select>
        ))}
        <button className="rounded-md bg-ink px-5 py-3 text-sm font-semibold text-paper">Compare</button>
      </form>
      <div className="overflow-hidden rounded-lg border border-ink/10 bg-paper">
        <div className="grid grid-cols-[180px_1fr_1fr] border-b border-ink/10 bg-ink text-sm font-semibold text-paper">
          <div className="p-4">Field</div>
          <Link href={`/species/${first.slug}`} className="p-4 italic">
            {first.scientificName}
          </Link>
          <Link href={`/species/${second.slug}`} className="p-4 italic">
            {second.scientificName}
          </Link>
        </div>
        {rows.map(([label, a, b]) => (
          <div key={label} className="grid grid-cols-[180px_1fr_1fr] border-b border-ink/10 text-sm last:border-b-0">
            <div className="bg-white/60 p-4 font-semibold">{label}</div>
            <div className="p-4 leading-6 text-ink/75">{a}</div>
            <div className="p-4 leading-6 text-ink/75">{b}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
