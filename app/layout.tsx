import type { Metadata } from "next";
import Link from "next/link";
import { BarChart3, Compass, GitBranch, Map, Search, Settings2, SplitSquareHorizontal } from "lucide-react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Blattodea Indica",
    template: "%s | Blattodea Indica"
  },
  description:
    "A scientific biodiversity platform foundation for taxonomy, distribution, ecology and identification of cockroaches recorded from India.",
  keywords: [
    "Blattodea Indica",
    "Indian cockroach species",
    "cockroach biodiversity India",
    "Blattodea taxonomy",
    "cockroaches of India"
  ]
};

const nav = [
  { href: "/species", label: "Species", icon: Search },
  { href: "/taxonomy", label: "Taxonomy", icon: GitBranch },
  { href: "/distribution", label: "Distribution", icon: Map },
  { href: "/identification", label: "Identification", icon: Compass },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/compare", label: "Compare", icon: SplitSquareHorizontal },
  { href: "/admin", label: "Admin", icon: Settings2 }
];

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="Blattodea Indica home">
      <span className="relative grid h-12 w-12 place-items-center rounded-full border border-ink/20 bg-paper shadow-sm">
        <span className="absolute h-8 w-5 rounded-full border border-ink/80 bg-[#7b4f39]" />
        <span className="absolute h-7 w-px bg-paper/80" />
        <span className="absolute left-3 top-4 h-px w-6 rotate-12 bg-ink/70" />
        <span className="absolute left-3 bottom-4 h-px w-6 -rotate-12 bg-ink/70" />
      </span>
      <span>
        <span className="block text-sm font-semibold uppercase tracking-[0.2em] text-ink">Blattodea</span>
        <span className="block text-sm font-semibold uppercase tracking-[0.22em] text-clay">Indica</span>
      </span>
    </Link>
  );
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/90 backdrop-blur">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
            <Logo />
            <nav className="flex flex-wrap gap-2" aria-label="Primary navigation">
              {nav.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    href={item.href}
                    key={item.href}
                    className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-4 py-2 text-sm font-medium text-ink transition hover:border-moss hover:bg-white"
                  >
                    <Icon aria-hidden className="h-4 w-4" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="border-t border-ink/10 bg-ink px-5 py-10 text-paper">
          <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-[1fr_2fr]">
            <div className="font-semibold uppercase tracking-[0.22em]">Blattodea Indica</div>
            <p className="max-w-3xl text-sm leading-6 text-paper/75">
              Built as a database-first foundation for Indian cockroach biodiversity. Seed data is provisional
              and must be replaced with reviewed records, traceable references and verified media as the project grows.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
