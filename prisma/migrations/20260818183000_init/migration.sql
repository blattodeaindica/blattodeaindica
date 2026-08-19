-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "TaxonRank" AS ENUM ('KINGDOM', 'PHYLUM', 'CLASS', 'ORDER', 'INFRAORDER', 'SUPERFAMILY', 'FAMILY', 'SUBFAMILY', 'GENUS', 'SPECIES', 'SUBSPECIES');

-- CreateEnum
CREATE TYPE "DataStatus" AS ENUM ('SEED_PROVISIONAL', 'VERIFIED', 'NEEDS_VERIFICATION', 'UNKNOWN');

-- CreateEnum
CREATE TYPE "PestStatus" AS ENUM ('MAJOR_PEST', 'MINOR_OCCASIONAL_PEST', 'NON_PEST', 'UNKNOWN');

-- CreateEnum
CREATE TYPE "OriginStatus" AS ENUM ('NATIVE', 'ENDEMIC', 'INTRODUCED', 'WIDESPREAD', 'UNKNOWN');

-- CreateEnum
CREATE TYPE "VerificationStatus" AS ENUM ('PENDING', 'REVIEWED', 'VERIFIED', 'NEEDS_REVIEW');

-- CreateTable
CREATE TABLE "Taxon" (
    "id" TEXT NOT NULL,
    "rank" "TaxonRank" NOT NULL,
    "name" TEXT NOT NULL,
    "authority" TEXT,
    "parentId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Taxon_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Species" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "taxonId" TEXT NOT NULL,
    "genus" TEXT NOT NULL,
    "species" TEXT NOT NULL,
    "commonNames" TEXT[],
    "dataStatus" "DataStatus" NOT NULL DEFAULT 'SEED_PROVISIONAL',
    "pestStatus" "PestStatus" NOT NULL DEFAULT 'UNKNOWN',
    "originStatus" "OriginStatus" NOT NULL DEFAULT 'UNKNOWN',
    "synanthropicStatus" TEXT NOT NULL DEFAULT 'Unknown',
    "bodyLengthMm" TEXT NOT NULL DEFAULT 'Unknown',
    "coloration" TEXT NOT NULL DEFAULT 'Unknown',
    "diagnosticSummary" TEXT NOT NULL DEFAULT 'Needs verification',
    "ecologySummary" TEXT NOT NULL DEFAULT 'Unknown',
    "habitatSummary" TEXT NOT NULL DEFAULT 'Unknown',
    "distributionSummary" TEXT NOT NULL DEFAULT 'Needs verification',
    "humanAssociationNote" TEXT NOT NULL DEFAULT 'Unknown',
    "needsTaxonomicReview" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Species_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Synonym" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "authority" TEXT,
    "speciesId" TEXT NOT NULL,

    CONSTRAINT "Synonym_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "State" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "region" TEXT NOT NULL,

    CONSTRAINT "State_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Locality" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "latitude" DOUBLE PRECISION,
    "longitude" DOUBLE PRECISION,
    "elevationM" INTEGER,
    "stateId" TEXT NOT NULL,

    CONSTRAINT "Locality_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DistributionRecord" (
    "id" TEXT NOT NULL,
    "speciesId" TEXT NOT NULL,
    "stateId" TEXT NOT NULL,
    "status" "VerificationStatus" NOT NULL DEFAULT 'NEEDS_REVIEW',
    "provenanceNote" TEXT NOT NULL,
    "sensitiveLocation" BOOLEAN NOT NULL DEFAULT false,
    "referenceId" TEXT,

    CONSTRAINT "DistributionRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Habitat" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,

    CONSTRAINT "Habitat_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Observation" (
    "id" TEXT NOT NULL,
    "speciesId" TEXT,
    "stateId" TEXT NOT NULL,
    "localityId" TEXT,
    "habitatId" TEXT,
    "observedAt" TIMESTAMP(3),
    "observerName" TEXT,
    "identificationNote" TEXT,
    "confidence" TEXT NOT NULL DEFAULT 'Unknown',
    "status" "VerificationStatus" NOT NULL DEFAULT 'PENDING',
    "sensitiveLocation" BOOLEAN NOT NULL DEFAULT true,
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Observation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ImageAsset" (
    "id" TEXT NOT NULL,
    "speciesId" TEXT,
    "observationId" TEXT,
    "kind" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "altText" TEXT NOT NULL,
    "photographer" TEXT NOT NULL DEFAULT 'Unknown',
    "license" TEXT NOT NULL DEFAULT 'Unknown',
    "source" TEXT NOT NULL DEFAULT 'Seed placeholder',
    "verificationStatus" "VerificationStatus" NOT NULL DEFAULT 'NEEDS_REVIEW',

    CONSTRAINT "ImageAsset_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Reference" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "authors" TEXT,
    "year" INTEGER,
    "sourceUrl" TEXT,
    "notes" TEXT,

    CONSTRAINT "Reference_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SpeciesReference" (
    "id" TEXT NOT NULL,
    "speciesId" TEXT NOT NULL,
    "referenceId" TEXT NOT NULL,
    "claimScope" TEXT NOT NULL,

    CONSTRAINT "SpeciesReference_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Trait" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "category" TEXT NOT NULL,

    CONSTRAINT "Trait_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SpeciesTrait" (
    "id" TEXT NOT NULL,
    "speciesId" TEXT NOT NULL,
    "traitId" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "status" "DataStatus" NOT NULL DEFAULT 'SEED_PROVISIONAL',

    CONSTRAINT "SpeciesTrait_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Taxon_name_idx" ON "Taxon"("name");

-- CreateIndex
CREATE INDEX "Taxon_parentId_idx" ON "Taxon"("parentId");

-- CreateIndex
CREATE UNIQUE INDEX "Taxon_rank_name_parentId_key" ON "Taxon"("rank", "name", "parentId");

-- CreateIndex
CREATE UNIQUE INDEX "Species_slug_key" ON "Species"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Species_taxonId_key" ON "Species"("taxonId");

-- CreateIndex
CREATE INDEX "Species_genus_idx" ON "Species"("genus");

-- CreateIndex
CREATE INDEX "Species_pestStatus_idx" ON "Species"("pestStatus");

-- CreateIndex
CREATE INDEX "Species_originStatus_idx" ON "Species"("originStatus");

-- CreateIndex
CREATE UNIQUE INDEX "State_slug_key" ON "State"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "State_name_key" ON "State"("name");

-- CreateIndex
CREATE INDEX "DistributionRecord_stateId_idx" ON "DistributionRecord"("stateId");

-- CreateIndex
CREATE UNIQUE INDEX "DistributionRecord_speciesId_stateId_provenanceNote_key" ON "DistributionRecord"("speciesId", "stateId", "provenanceNote");

-- CreateIndex
CREATE UNIQUE INDEX "Habitat_slug_key" ON "Habitat"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Habitat_name_key" ON "Habitat"("name");

-- CreateIndex
CREATE UNIQUE INDEX "SpeciesReference_speciesId_referenceId_claimScope_key" ON "SpeciesReference"("speciesId", "referenceId", "claimScope");

-- CreateIndex
CREATE UNIQUE INDEX "Trait_slug_key" ON "Trait"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "SpeciesTrait_speciesId_traitId_key" ON "SpeciesTrait"("speciesId", "traitId");

-- AddForeignKey
ALTER TABLE "Taxon" ADD CONSTRAINT "Taxon_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "Taxon"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Species" ADD CONSTRAINT "Species_taxonId_fkey" FOREIGN KEY ("taxonId") REFERENCES "Taxon"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Synonym" ADD CONSTRAINT "Synonym_speciesId_fkey" FOREIGN KEY ("speciesId") REFERENCES "Species"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Locality" ADD CONSTRAINT "Locality_stateId_fkey" FOREIGN KEY ("stateId") REFERENCES "State"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DistributionRecord" ADD CONSTRAINT "DistributionRecord_speciesId_fkey" FOREIGN KEY ("speciesId") REFERENCES "Species"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DistributionRecord" ADD CONSTRAINT "DistributionRecord_stateId_fkey" FOREIGN KEY ("stateId") REFERENCES "State"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DistributionRecord" ADD CONSTRAINT "DistributionRecord_referenceId_fkey" FOREIGN KEY ("referenceId") REFERENCES "Reference"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Observation" ADD CONSTRAINT "Observation_speciesId_fkey" FOREIGN KEY ("speciesId") REFERENCES "Species"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Observation" ADD CONSTRAINT "Observation_stateId_fkey" FOREIGN KEY ("stateId") REFERENCES "State"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Observation" ADD CONSTRAINT "Observation_localityId_fkey" FOREIGN KEY ("localityId") REFERENCES "Locality"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Observation" ADD CONSTRAINT "Observation_habitatId_fkey" FOREIGN KEY ("habitatId") REFERENCES "Habitat"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ImageAsset" ADD CONSTRAINT "ImageAsset_speciesId_fkey" FOREIGN KEY ("speciesId") REFERENCES "Species"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ImageAsset" ADD CONSTRAINT "ImageAsset_observationId_fkey" FOREIGN KEY ("observationId") REFERENCES "Observation"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SpeciesReference" ADD CONSTRAINT "SpeciesReference_speciesId_fkey" FOREIGN KEY ("speciesId") REFERENCES "Species"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SpeciesReference" ADD CONSTRAINT "SpeciesReference_referenceId_fkey" FOREIGN KEY ("referenceId") REFERENCES "Reference"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SpeciesTrait" ADD CONSTRAINT "SpeciesTrait_speciesId_fkey" FOREIGN KEY ("speciesId") REFERENCES "Species"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SpeciesTrait" ADD CONSTRAINT "SpeciesTrait_traitId_fkey" FOREIGN KEY ("traitId") REFERENCES "Trait"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
