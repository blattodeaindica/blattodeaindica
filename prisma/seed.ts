import { species } from "../lib/data";

async function main() {
  console.log(`Blattodea Indica seed preview: ${species.length} provisional species records.`);
  console.log("Connect DATABASE_URL and replace this preview with Prisma createMany/upsert calls before production import.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
