# Blattodea Indica

Blattodea Indica is a database-first Next.js foundation for an Indian cockroach biodiversity platform. It combines provisional species records, taxonomy exploration, distribution views, analytics, identification workflow scaffolding, comparison, and admin architecture notes.

The included seed dataset is explicitly provisional. It is not a checklist of Indian Blattodea and must not be cited as authoritative scientific data.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Prisma schema designed for PostgreSQL
- Data-driven seed layer that can later be replaced by Prisma queries

## Development

```bash
npm install
npm run dev
```

## Data Integrity

Do not invent species, authorities, distribution records, conservation claims, or references. Unknown fields should remain `Unknown` or `Needs verification` until a traceable source or expert review is connected.
