export type DataStatus = "Seed provisional" | "Verified" | "Needs verification" | "Unknown";
export type PestStatus = "Major pest" | "Minor/occasional pest" | "Non-pest" | "Unknown";
export type OriginStatus = "Native" | "Endemic" | "Introduced" | "Widespread" | "Unknown";
export type VerificationStatus = "Pending" | "Reviewed" | "Verified" | "Needs review";

export type TaxonRank =
  | "Kingdom"
  | "Phylum"
  | "Class"
  | "Order"
  | "Infraorder"
  | "Superfamily"
  | "Family"
  | "Subfamily"
  | "Genus"
  | "Species";

export type TaxonNode = {
  id: string;
  rank: TaxonRank;
  name: string;
  slug: string;
  parentId?: string;
  authority?: string;
  imageUrl?: string;
};

export type DistributionRecord = {
  state: string;
  region: string;
  status: VerificationStatus;
  provenance: string;
};

export type SpeciesMedia = {
  kind: string;
  url: string;
  alt: string;
  photographer: string;
  license: string;
  verificationStatus: VerificationStatus;
};

export type Reference = {
  title: string;
  authors?: string;
  year?: number;
  note?: string;
};

export type Species = {
  id: string;
  slug: string;
  scientificName: string;
  authority: string;
  commonNames: string[];
  taxonomy: {
    kingdom: string;
    phylum: string;
    className: string;
    order: string;
    infraorder: string;
    superfamily: string;
    family: string;
    subfamily: string;
    genus: string;
    species: string;
  };
  synonyms: string[];
  dataStatus: DataStatus;
  pestStatus: PestStatus;
  originStatus: OriginStatus;
  synanthropicStatus: string;
  endemic: boolean;
  bodyLength: string;
  coloration: string;
  wingCharacteristics: string;
  pronotum: string;
  diagnosticCharacteristics: string[];
  sexualDimorphism: string;
  antennae: string;
  legs: string;
  cerci: string;
  lifeCycle: string;
  ootheca: string;
  nymph: string;
  reproduction: string;
  diet: string;
  behavior: string;
  activityPeriod: string;
  socialBehavior: string;
  habitat: string[];
  ecologicalRole: string;
  distribution: DistributionRecord[];
  globalDistribution: string;
  humanAssociationNote: string;
  media: SpeciesMedia[];
  references: Reference[];
  needsTaxonomicReview: boolean;
};
