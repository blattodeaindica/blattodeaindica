import { CheckCircle2, Database, FileSpreadsheet, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Admin Architecture",
  description: "Researcher and administrator workflow architecture for future authoritative Blattodea Indica curation."
};

const workflows = [
  {
    icon: Database,
    title: "Taxonomy curation",
    text: "Add taxa, revise genus placement, manage synonyms and preserve taxonomic history with validation."
  },
  {
    icon: ShieldCheck,
    title: "Observation review",
    text: "Move submissions through Pending, Reviewed and Verified states with expert correction and sensitive-location controls."
  },
  {
    icon: FileSpreadsheet,
    title: "Bulk import",
    text: "Import CSV, Excel or database records into normalized species, state, locality, image and reference tables."
  },
  {
    icon: CheckCircle2,
    title: "Provenance checks",
    text: "Require references or reviewer notes before records become authoritative."
  }
];

export default function AdminPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-12">
      <div className="mb-8 max-w-3xl">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-clay">Admin architecture</p>
        <h1 className="text-4xl font-semibold text-ink md:text-5xl">Researcher-only curation model</h1>
        <p className="mt-4 text-sm leading-6 text-ink/65">
          This page documents the intended authenticated admin surface. It is not enabled for arbitrary users in the first release.
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {workflows.map((workflow) => {
          const Icon = workflow.icon;
          return (
            <div key={workflow.title} className="rounded-lg border border-ink/10 bg-paper p-6">
              <Icon className="mb-4 h-6 w-6 text-moss" />
              <h2 className="text-2xl font-semibold">{workflow.title}</h2>
              <p className="mt-3 text-sm leading-7 text-ink/70">{workflow.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
