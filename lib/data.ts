import type { Species, TaxonNode } from "@/lib/types";

export const platformNotice =
  "Seed dataset for product development. It is not a complete checklist of Indian Blattodea and must not be cited as authoritative.";

export const indiaStates = [
  { name: "Andaman and Nicobar Islands", slug: "andaman-and-nicobar-islands", region: "Islands" },
  { name: "Delhi", slug: "delhi", region: "North India" },
  { name: "Karnataka", slug: "karnataka", region: "South India" },
  { name: "Kerala", slug: "kerala", region: "South India" },
  { name: "Maharashtra", slug: "maharashtra", region: "West India" },
  { name: "Tamil Nadu", slug: "tamil-nadu", region: "South India" },
  { name: "West Bengal", slug: "west-bengal", region: "East India" }
];

export const taxa: TaxonNode[] = [
  { id: "animalia", rank: "Kingdom", name: "Animalia", slug: "animalia" },
  { id: "arthropoda", rank: "Phylum", name: "Arthropoda", slug: "arthropoda", parentId: "animalia" },
  { id: "insecta", rank: "Class", name: "Insecta", slug: "insecta", parentId: "arthropoda" },
  { id: "blattodea", rank: "Order", name: "Blattodea", slug: "blattodea", parentId: "insecta" },
  { id: "blattoidea", rank: "Superfamily", name: "Blattoidea", slug: "blattoidea", parentId: "blattodea" },
  { id: "blaberoidea", rank: "Superfamily", name: "Blaberoidea", slug: "blaberoidea", parentId: "blattodea" },
  { id: "blattidae", rank: "Family", name: "Blattidae", slug: "blattidae", parentId: "blattoidea" },
  { id: "blaberidae", rank: "Family", name: "Blaberidae", slug: "blaberidae", parentId: "blaberoidea" },
  { id: "ectobiidae", rank: "Family", name: "Ectobiidae", slug: "ectobiidae", parentId: "blaberoidea" },
  { id: "periplaneta", rank: "Genus", name: "Periplaneta", slug: "periplaneta", parentId: "blattidae" },
  { id: "blattella", rank: "Genus", name: "Blattella", slug: "blattella", parentId: "ectobiidae" },
  { id: "shelfordella", rank: "Genus", name: "Shelfordella", slug: "shelfordella", parentId: "ectobiidae" },
  { id: "pycnoscelus", rank: "Genus", name: "Pycnoscelus", slug: "pycnoscelus", parentId: "blaberidae" }
];

const insectImage =
  "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80";
const forestImage =
  "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80";
const specimenImage =
  "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=1200&q=80";

export const species: Species[] = [
  {
    id: "periplaneta-americana",
    slug: "periplaneta-americana",
    scientificName: "Periplaneta americana",
    authority: "Linnaeus, 1758",
    commonNames: ["American cockroach"],
    taxonomy: {
      kingdom: "Animalia",
      phylum: "Arthropoda",
      className: "Insecta",
      order: "Blattodea",
      infraorder: "Blattaria",
      superfamily: "Blattoidea",
      family: "Blattidae",
      subfamily: "Blattinae",
      genus: "Periplaneta",
      species: "americana"
    },
    synonyms: [],
    dataStatus: "Seed provisional",
    pestStatus: "Major pest",
    originStatus: "Introduced",
    synanthropicStatus: "Strongly synanthropic in many warm urban environments",
    endemic: false,
    bodyLength: "Approximately 30-40 mm in many field guides; verify by source before citation",
    coloration: "Reddish brown with a pale margin on the pronotum",
    wingCharacteristics: "Fully winged adults; wings usually extend beyond the abdomen",
    pronotum: "Pale border around a darker central pronotal mark",
    diagnosticCharacteristics: [
      "Large body size among common urban cockroaches",
      "Reddish brown adult coloration",
      "Pale pronotal margin",
      "Long wings in adults"
    ],
    sexualDimorphism: "Needs verification",
    antennae: "Long, filiform antennae typical of cockroaches",
    legs: "Spiny cursorial legs",
    cerci: "Present; detailed diagnostic value needs verification",
    lifeCycle: "Egg case, nymphal instars, adult; durations vary with temperature and food availability",
    ootheca: "Ootheca present; details should be tied to a verified reference",
    nymph: "Wingless nymphs resemble smaller adults",
    reproduction: "Sexual reproduction; verify regional biological details before publication",
    diet: "Omnivorous scavenger in human-associated habitats",
    behavior: "Mostly nocturnal and fast moving; often associated with drains, kitchens and warm service areas",
    activityPeriod: "Primarily nocturnal",
    socialBehavior: "Aggregates in suitable shelter; not eusocial",
    habitat: ["Urban buildings", "Drains", "Food storage areas", "Warm humid shelters"],
    ecologicalRole: "Scavenger and decomposer in anthropogenic habitats",
    distribution: [
      { state: "Delhi", region: "North India", status: "Needs review", provenance: "Seed record: widespread synanthropic species, locality evidence pending" },
      { state: "Maharashtra", region: "West India", status: "Needs review", provenance: "Seed record: widespread synanthropic species, locality evidence pending" },
      { state: "Tamil Nadu", region: "South India", status: "Needs review", provenance: "Seed record: widespread synanthropic species, locality evidence pending" }
    ],
    globalDistribution: "Cosmopolitan in warm human-associated habitats",
    humanAssociationNote: "A significant pest species; it should not be used to generalize about most cockroach diversity.",
    media: [
      {
        kind: "Adult placeholder",
        url: insectImage,
        alt: "Placeholder close-up used until verified species media are added",
        photographer: "Unsplash contributor",
        license: "Unsplash license; replace with verified species image",
        verificationStatus: "Needs review"
      }
    ],
    references: [
      { title: "Seed biological profile awaiting formal reference linkage", note: "Do not cite this seed entry as a taxonomic source." }
    ],
    needsTaxonomicReview: true
  },
  {
    id: "blattella-germanica",
    slug: "blattella-germanica",
    scientificName: "Blattella germanica",
    authority: "Linnaeus, 1767",
    commonNames: ["German cockroach"],
    taxonomy: {
      kingdom: "Animalia",
      phylum: "Arthropoda",
      className: "Insecta",
      order: "Blattodea",
      infraorder: "Blattaria",
      superfamily: "Blaberoidea",
      family: "Ectobiidae",
      subfamily: "Blattellinae",
      genus: "Blattella",
      species: "germanica"
    },
    synonyms: [],
    dataStatus: "Seed provisional",
    pestStatus: "Major pest",
    originStatus: "Introduced",
    synanthropicStatus: "Obligate or near-obligate indoor synanthrope in many regions",
    endemic: false,
    bodyLength: "Approximately 11-16 mm in common diagnostic resources; verify before citation",
    coloration: "Light brown to tan",
    wingCharacteristics: "Adults winged; usually run rather than fly",
    pronotum: "Two dark longitudinal stripes on pronotum are a common field character",
    diagnosticCharacteristics: [
      "Small urban cockroach",
      "Two dark pronotal stripes",
      "Frequently found indoors near warmth, food and moisture"
    ],
    sexualDimorphism: "Needs verification",
    antennae: "Long and slender",
    legs: "Spiny cursorial legs",
    cerci: "Present; detailed diagnostic value needs verification",
    lifeCycle: "Rapid indoor life cycle under favorable conditions; verify local duration claims",
    ootheca: "Female carries ootheca for much of development in many accounts",
    nymph: "Small, dark nymphs with developing wing pads",
    reproduction: "High reproductive potential in indoor infestations",
    diet: "Omnivorous scavenger",
    behavior: "Nocturnal, sheltering in crevices close to food and moisture",
    activityPeriod: "Primarily nocturnal",
    socialBehavior: "Aggregates in refuges; not eusocial",
    habitat: ["Kitchens", "Restaurants", "Hospitals", "Food handling sites", "Heated buildings"],
    ecologicalRole: "Scavenger in human-associated microhabitats",
    distribution: [
      { state: "Delhi", region: "North India", status: "Needs review", provenance: "Seed record: synanthropic species, locality evidence pending" },
      { state: "Karnataka", region: "South India", status: "Needs review", provenance: "Seed record: synanthropic species, locality evidence pending" },
      { state: "West Bengal", region: "East India", status: "Needs review", provenance: "Seed record: synanthropic species, locality evidence pending" }
    ],
    globalDistribution: "Cosmopolitan indoor pest",
    humanAssociationNote: "A major indoor pest; the platform explicitly separates pest species from broader biodiversity records.",
    media: [
      {
        kind: "Diagnostic placeholder",
        url: specimenImage,
        alt: "Placeholder specimen image used until verified Blattella germanica media are added",
        photographer: "Unsplash contributor",
        license: "Unsplash license; replace with verified species image",
        verificationStatus: "Needs review"
      }
    ],
    references: [
      { title: "Seed biological profile awaiting formal reference linkage", note: "Do not cite this seed entry as a taxonomic source." }
    ],
    needsTaxonomicReview: true
  },
  {
    id: "pycnoscelus-surinamensis",
    slug: "pycnoscelus-surinamensis",
    scientificName: "Pycnoscelus surinamensis",
    authority: "Linnaeus, 1758",
    commonNames: ["Surinam cockroach", "Greenhouse cockroach"],
    taxonomy: {
      kingdom: "Animalia",
      phylum: "Arthropoda",
      className: "Insecta",
      order: "Blattodea",
      infraorder: "Blattaria",
      superfamily: "Blaberoidea",
      family: "Blaberidae",
      subfamily: "Pycnoscelinae",
      genus: "Pycnoscelus",
      species: "surinamensis"
    },
    synonyms: [],
    dataStatus: "Seed provisional",
    pestStatus: "Minor/occasional pest",
    originStatus: "Widespread",
    synanthropicStatus: "Often associated with soil, gardens, compost and greenhouses",
    endemic: false,
    bodyLength: "Needs verification",
    coloration: "Dark brown to blackish body with paler wings in many descriptions",
    wingCharacteristics: "Adults winged; field confirmation required",
    pronotum: "Needs verification",
    diagnosticCharacteristics: [
      "Often encountered in soil and plant-associated substrates",
      "May be associated with greenhouses and potted plants",
      "Species-level confirmation should use expert review"
    ],
    sexualDimorphism: "Needs verification",
    antennae: "Unknown",
    legs: "Unknown",
    cerci: "Unknown",
    lifeCycle: "Needs verification",
    ootheca: "Needs verification",
    nymph: "Needs verification",
    reproduction: "Needs verification",
    diet: "Decaying plant matter and organic substrates are often noted; verify regionally",
    behavior: "Burrowing or substrate-associated behavior reported in general accounts",
    activityPeriod: "Unknown",
    socialBehavior: "Unknown",
    habitat: ["Soil", "Leaf litter", "Greenhouses", "Compost", "Gardens"],
    ecologicalRole: "Potential detritivore in soil and litter systems",
    distribution: [
      { state: "Kerala", region: "South India", status: "Needs review", provenance: "Seed record: occurrence evidence pending" },
      { state: "Andaman and Nicobar Islands", region: "Islands", status: "Needs review", provenance: "Seed record: occurrence evidence pending" }
    ],
    globalDistribution: "Widespread in tropical and subtropical regions; often transported with plants",
    humanAssociationNote: "Occasionally associated with horticulture; not a typical household pest profile.",
    media: [
      {
        kind: "Habitat placeholder",
        url: forestImage,
        alt: "Leaf litter habitat placeholder for non-household cockroach diversity",
        photographer: "Unsplash contributor",
        license: "Unsplash license; replace with verified habitat media",
        verificationStatus: "Needs review"
      }
    ],
    references: [
      { title: "Seed biological profile awaiting formal reference linkage", note: "Do not cite this seed entry as a taxonomic source." }
    ],
    needsTaxonomicReview: true
  }
];

export function getSpeciesBySlug(slug: string) {
  return species.find((item) => item.slug === slug);
}

export function getFamilies() {
  return [...new Set(species.map((item) => item.taxonomy.family))].sort();
}

export function getGenera() {
  return [...new Set(species.map((item) => item.taxonomy.genus))].sort();
}

export function getStateSummaries() {
  return indiaStates.map((state) => {
    const records = species.flatMap((item) =>
      item.distribution
        .filter((record) => record.state === state.name)
        .map((record) => ({ species: item, record }))
    );

    return {
      ...state,
      records,
      speciesCount: new Set(records.map((record) => record.species.slug)).size,
      generaCount: new Set(records.map((record) => record.species.taxonomy.genus)).size,
      familiesCount: new Set(records.map((record) => record.species.taxonomy.family)).size,
      verifiedCount: records.filter((record) => record.record.status === "Verified").length
    };
  });
}

export function getStats() {
  return {
    species: species.length,
    genera: getGenera().length,
    families: getFamilies().length,
    states: getStateSummaries().filter((state) => state.speciesCount > 0).length,
    pestSpecies: species.filter((item) => item.pestStatus === "Major pest" || item.pestStatus === "Minor/occasional pest").length,
    endemicSpecies: species.filter((item) => item.endemic).length,
    verifiedObservations: 0
  };
}

export function searchSpecies(query: string) {
  const normalized = query.trim().toLowerCase();

  if (!normalized) {
    return species;
  }

  return species.filter((item) => {
    const fields = [
      item.scientificName,
      item.authority,
      item.taxonomy.family,
      item.taxonomy.genus,
      item.pestStatus,
      item.originStatus,
      ...item.commonNames,
      ...item.habitat,
      ...item.distribution.map((record) => record.state)
    ];

    return fields.some((field) => field.toLowerCase().includes(normalized));
  });
}

export function getTaxonomyTree() {
  return taxa.map((taxon) => ({
    ...taxon,
    speciesCount:
      taxon.rank === "Family"
        ? species.filter((item) => item.taxonomy.family === taxon.name).length
        : taxon.rank === "Genus"
          ? species.filter((item) => item.taxonomy.genus === taxon.name).length
          : taxon.name === "Blattodea"
            ? species.length
            : 0
  }));
}
