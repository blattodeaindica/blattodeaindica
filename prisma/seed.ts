import { PrismaClient } from "@prisma/client";
import { taxa, indiaStates, species } from "../lib/data";

const prisma = new PrismaClient();

function mapTaxonRank(rank: string) {
  return rank.toUpperCase() as any;
}

function mapDataStatus(status: string) {
  switch (status) {
    case "Seed provisional":
      return "SEED_PROVISIONAL";
    case "Verified":
      return "VERIFIED";
    case "Needs verification":
      return "NEEDS_VERIFICATION";
    default:
      return "UNKNOWN";
  }
}

function mapPestStatus(status: string) {
  switch (status) {
    case "Major pest":
      return "MAJOR_PEST";
    case "Minor/occasional pest":
      return "MINOR_OCCASIONAL_PEST";
    case "Non-pest":
      return "NON_PEST";
    default:
      return "UNKNOWN";
  }
}

function mapOriginStatus(status: string) {
  switch (status) {
    case "Native":
      return "NATIVE";
    case "Endemic":
      return "ENDEMIC";
    case "Introduced":
      return "INTRODUCED";
    case "Widespread":
      return "WIDESPREAD";
    default:
      return "UNKNOWN";
  }
}

function mapVerificationStatus(status: string) {
  switch (status) {
    case "Pending":
      return "PENDING";
    case "Reviewed":
      return "REVIEWED";
    case "Verified":
      return "VERIFIED";
    case "Needs review":
      return "NEEDS_REVIEW";
    default:
      return "PENDING";
  }
}

const traitsToSeed = [
  { slug: "body-length", name: "Body Length", category: "Morphology" },
  { slug: "coloration", name: "Coloration", category: "Morphology" },
  { slug: "wings", name: "Wing Characteristics", category: "Morphology" },
  { slug: "pronotum", name: "Pronotum", category: "Morphology" },
  { slug: "antennae", name: "Antennae", category: "Morphology" },
  { slug: "legs", name: "Legs", category: "Morphology" },
  { slug: "cerci", name: "Cerci", category: "Morphology" },
  { slug: "sexual-dimorphism", name: "Sexual Dimorphism", category: "Morphology" },
  { slug: "life-cycle", name: "Life Cycle", category: "Biology" },
  { slug: "ootheca", name: "Ootheca", category: "Biology" },
  { slug: "nymph", name: "Nymph Stage", category: "Biology" },
  { slug: "reproduction", name: "Reproduction", category: "Biology" },
  { slug: "diet", name: "Diet", category: "Ecology" },
  { slug: "behavior", name: "Behavior", category: "Ecology" },
  { slug: "activity-period", name: "Activity Period", category: "Ecology" },
  { slug: "social-behavior", name: "Social Behavior", category: "Ecology" }
];

async function main() {
  console.log("Cleaning database...");
  await prisma.speciesTrait.deleteMany();
  await prisma.trait.deleteMany();
  await prisma.speciesReference.deleteMany();
  await prisma.reference.deleteMany();
  await prisma.imageAsset.deleteMany();
  await prisma.distributionRecord.deleteMany();
  await prisma.locality.deleteMany();
  await prisma.state.deleteMany();
  await prisma.observation.deleteMany();
  await prisma.synonym.deleteMany();
  await prisma.species.deleteMany();
  await prisma.taxon.deleteMany();

  console.log("Seeding taxonomy nodes...");
  const rankOrder: Record<string, number> = {
    "Kingdom": 1,
    "Phylum": 2,
    "Class": 3,
    "Order": 4,
    "Superfamily": 5,
    "Family": 6,
    "Genus": 7
  };

  const sortedTaxa = [...taxa].sort((a, b) => {
    const orderA = rankOrder[a.rank] || 99;
    const orderB = rankOrder[b.rank] || 99;
    return orderA - orderB;
  });

  for (const taxon of sortedTaxa) {
    await prisma.taxon.create({
      data: {
        id: taxon.id,
        rank: mapTaxonRank(taxon.rank),
        name: taxon.name,
        authority: taxon.authority || null,
        parentId: taxon.parentId || null
      }
    });
  }

  console.log("Seeding Indian states...");
  for (const state of indiaStates) {
    await prisma.state.create({
      data: {
        slug: state.slug,
        name: state.name,
        region: state.region
      }
    });
  }

  console.log("Seeding trait definitions...");
  const traitMap: Record<string, string> = {};
  for (const trait of traitsToSeed) {
    const created = await prisma.trait.create({
      data: trait
    });
    traitMap[trait.slug] = created.id;
  }

  console.log("Seeding species profiles...");
  for (const item of species) {
    // 1. Determine parent taxon (genus node)
    const genusName = item.taxonomy.genus;
    const genusTaxon = await prisma.taxon.findFirst({
      where: { name: genusName, rank: "GENUS" }
    });

    if (!genusTaxon) {
      throw new Error(`Genus taxon not found for species: ${item.scientificName}`);
    }

    // 2. Create the Species Taxon node
    const speciesTaxonId = `taxon-${item.id}`;
    await prisma.taxon.create({
      data: {
        id: speciesTaxonId,
        rank: "SPECIES",
        name: item.taxonomy.species,
        authority: item.authority,
        parentId: genusTaxon.id
      }
    });

    // 3. Create the Species record
    const createdSpecies = await prisma.species.create({
      data: {
        id: item.id,
        slug: item.slug,
        taxonId: speciesTaxonId,
        genus: item.taxonomy.genus,
        species: item.taxonomy.species,
        commonNames: item.commonNames,
        dataStatus: mapDataStatus(item.dataStatus),
        pestStatus: mapPestStatus(item.pestStatus),
        originStatus: mapOriginStatus(item.originStatus),
        synanthropicStatus: item.synanthropicStatus,
        bodyLengthMm: item.bodyLength,
        coloration: item.coloration,
        diagnosticSummary: item.diagnosticCharacteristics.join("; "),
        ecologySummary: item.ecologicalRole || "Unknown",
        habitatSummary: item.habitat.join(", "),
        distributionSummary: item.globalDistribution,
        humanAssociationNote: item.humanAssociationNote,
        needsTaxonomicReview: item.needsTaxonomicReview,
        isTermite: item.taxonomy.infraorder === "Isoptera"
      }
    });

    // 4. Create synonyms
    for (const syn of item.synonyms) {
      await prisma.synonym.create({
        data: {
          name: syn,
          speciesId: createdSpecies.id
        }
      });
    }

    // 5. Create distribution records
    for (const dist of item.distribution) {
      const dbState = await prisma.state.findUnique({
        where: { name: dist.state }
      });
      if (dbState) {
        await prisma.distributionRecord.create({
          data: {
            speciesId: createdSpecies.id,
            stateId: dbState.id,
            status: mapVerificationStatus(dist.status),
            provenanceNote: dist.provenance
          }
        });
      }
    }

    // 6. Create media assets
    for (const mediaItem of item.media) {
      await prisma.imageAsset.create({
        data: {
          speciesId: createdSpecies.id,
          kind: mediaItem.kind,
          url: mediaItem.url,
          altText: mediaItem.alt,
          photographer: mediaItem.photographer,
          license: mediaItem.license,
          verificationStatus: mapVerificationStatus(mediaItem.verificationStatus)
        }
      });
    }

    // 7. Create references
    for (const ref of item.references) {
      const createdRef = await prisma.reference.create({
        data: {
          title: ref.title,
          notes: ref.note || null
        }
      });

      await prisma.speciesReference.create({
        data: {
          speciesId: createdSpecies.id,
          referenceId: createdRef.id,
          claimScope: "General biology"
        }
      });
    }

    // 8. Create species traits
    const traitValues: Record<string, string> = {
      "body-length": item.bodyLength,
      coloration: item.coloration,
      wings: item.wingCharacteristics,
      pronotum: item.pronotum,
      antennae: item.antennae,
      legs: item.legs,
      cerci: item.cerci,
      "sexual-dimorphism": item.sexualDimorphism,
      "life-cycle": item.lifeCycle,
      ootheca: item.ootheca,
      nymph: item.nymph,
      reproduction: item.reproduction,
      diet: item.diet,
      behavior: item.behavior,
      "activity-period": item.activityPeriod,
      "social-behavior": item.socialBehavior
    };

    for (const [traitSlug, traitVal] of Object.entries(traitValues)) {
      const traitId = traitMap[traitSlug];
      if (traitId) {
        await prisma.speciesTrait.create({
          data: {
            speciesId: createdSpecies.id,
            traitId,
            value: traitVal,
            status: mapDataStatus(item.dataStatus)
          }
        });
      }
    }
  }

  console.log("Seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
