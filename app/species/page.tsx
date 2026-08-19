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

  const cockroaches = results.filter((item) => item.taxonomy.infraorder !== "Isoptera");
  const termites = results.filter((item) => item.taxonomy.infraorder === "Isoptera");

  return (
    <section className="mx-auto max-w-7xl px-5 py-12">
      <div className="mb-8 max-w-3xl">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-clay">Species database</p>
        <h1 className="text-4xl font-semibold text-ink md:text-5xl">Search Indian cockroach & termite records</h1>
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
      <div className="mb-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink/60">
        <span>{results.length} records shown</span>
        <span>Families: {getFamilies().join(", ")}</span>
        <span>Genera: {getGenera().join(", ")}</span>
      </div>

      {cockroaches.length > 0 && (
        <div className="mb-12">
          <div className="mb-6 flex items-center gap-3 border-b border-ink/10 pb-3">
            <h2 className="text-2xl font-bold text-ink">🪳 Cockroaches</h2>
            <span className="rounded-full bg-clay/10 px-2.5 py-0.5 text-xs font-semibold text-clay">
              {cockroaches.length} species
            </span>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {cockroaches.map((item) => (
              <SpeciesCard item={item} key={item.slug} />
            ))}
          </div>
        </div>
      )}

      {termites.length > 0 && (
        <div className="mb-12">
          <div className="mb-6 flex items-center gap-3 border-b border-ink/10 pb-3">
            <h2 className="text-2xl font-bold text-ink">🪵 Termites</h2>
            <span className="rounded-full bg-moss/10 px-2.5 py-0.5 text-xs font-semibold text-moss">
              {termites.length} species
            </span>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {termites.map((item) => (
              <SpeciesCard item={item} key={item.slug} />
            ))}
          </div>
        </div>
      )}

      {species.length === 0 || results.length === 0 ? (
        <p className="rounded-lg border border-ink/10 bg-paper p-6 text-sm text-ink/70">No matching provisional records currently available.</p>
      ) : null}
    </section>
  );
}
