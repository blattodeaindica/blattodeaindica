import { SpeciesCard } from "@/components/SpeciesCard";
import { getFamilies, getGenera, platformNotice, searchSpecies, species } from "@/lib/data";

export const metadata = {
  title: "Explore Species",
  description: "Search provisional Blattodea Indica species records by scientific name, family, genus, state, habitat and pest status."
};

export default async function SpeciesPage({ searchParams }: { searchParams: Promise<{ q?: string; family?: string; pest?: string }> }) {
  const params = await searchParams;
  const query = params.q ?? "";
  const family = params.family ?? "";
  const pest = params.pest ?? "";
  const results = searchSpecies(query).filter((item) => {
    const familyMatch = family ? item.taxonomy.family === family : true;
    const pestMatch = pest ? item.pestStatus === pest : true;
    return familyMatch && pestMatch;
  });

  return (
    <section className="mx-auto max-w-7xl px-5 py-12">
      <div className="mb-8 max-w-3xl">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-clay">Species database</p>
        <h1 className="text-4xl font-semibold text-ink md:text-5xl">Search Indian cockroach records</h1>
        <p className="mt-4 text-sm leading-6 text-ink/65">{platformNotice}</p>
      </div>
      <form className="mb-8 grid gap-3 rounded-lg border border-ink/10 bg-paper p-4 md:grid-cols-[1fr_220px_220px_auto]">
        <input
          className="rounded-md border border-ink/15 bg-white px-4 py-3 text-sm outline-none focus:border-moss"
          name="q"
          placeholder="Scientific name, genus, family, state, habitat..."
          defaultValue={query}
        />
        <select name="family" defaultValue={family} className="rounded-md border border-ink/15 bg-white px-4 py-3 text-sm">
          <option value="">All families</option>
          {getFamilies().map((item) => (
            <option value={item} key={item}>
              {item}
            </option>
          ))}
        </select>
        <select name="pest" defaultValue={pest} className="rounded-md border border-ink/15 bg-white px-4 py-3 text-sm">
          <option value="">All pest statuses</option>
          <option>Major pest</option>
          <option>Minor/occasional pest</option>
          <option>Non-pest</option>
          <option>Unknown</option>
        </select>
        <button className="rounded-md bg-ink px-5 py-3 text-sm font-semibold text-paper">Search</button>
      </form>
      <div className="mb-4 flex flex-wrap gap-2 text-sm text-ink/60">
        <span>{results.length} records shown</span>
        <span>Families: {getFamilies().join(", ")}</span>
        <span>Genera: {getGenera().join(", ")}</span>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {results.map((item) => (
          <SpeciesCard item={item} key={item.slug} />
        ))}
      </div>
      {species.length === 0 || results.length === 0 ? (
        <p className="rounded-lg border border-ink/10 bg-paper p-6 text-sm text-ink/70">No matching provisional records currently available.</p>
      ) : null}
    </section>
  );
}
