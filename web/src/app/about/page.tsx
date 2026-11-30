import Link from "@/components/Link";
import { Sparkles, ExternalLink } from "lucide-react";
import { totalItemCount, totalRecipeCount } from "@/lib/data";

export const metadata = {
  title: "About",
  description:
    "About the Nodiatis Wiki & Crafting Calculator — a companion to nodtools.net that adds a multi-item crafting planner and a mobile-first design.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const itemCount = totalItemCount();
  const recipeCount = totalRecipeCount();

  return (
    <div className="max-w-3xl mx-auto px-6 py-12 md:py-16">
      <header className="mb-10">
        <p className="font-mono text-[11px] tracking-[0.4em] uppercase text-[var(--color-gold)] mb-3 flex items-center gap-2">
          <Sparkles size={12} className="opacity-70" />
          About
        </p>
        <h1 className="font-[family-name:var(--font-display-loaded)] text-3xl md:text-5xl text-[var(--color-fg-1)]">
          A wiki built for players
        </h1>
      </header>

      <section className="prose prose-invert max-w-none text-[var(--color-fg-2)] leading-relaxed space-y-5">
        <p>
          This site is a companion to{" "}
          <a
            href="https://nodtools.net"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--color-gold)] hover:underline inline-flex items-center gap-1"
          >
            nodtools.net
            <ExternalLink size={12} />
          </a>
          &nbsp;— a huge community-built knowledge base that&apos;s served
          Nodiatis players for years, but designed for desktop and without a
          way to plan a crafting run across multiple items at once. This site
          fixes that.
        </p>

        <p>
          Browse {itemCount.toLocaleString("en-US")} items by category, view{" "}
          {recipeCount.toLocaleString("en-US")} recipes with full base-mat breakdowns,
          save favorites, and add anything to a planner that aggregates a
          single shopping list across every recipe — picking what you want to
          craft from raw or buy as intermediate.
        </p>
      </section>

      <section className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
        <InfoCard title="Stack">
          Next.js 16, React 19, TypeScript, Tailwind v4, Fuse.js for fuzzy
          search, deployed on Vercel.
        </InfoCard>
        <InfoCard title="Storage">
          Favorites and planner are kept in your browser&apos;s localStorage —
          nothing is sent to any server. Cloud sync is on the roadmap.
        </InfoCard>
        <InfoCard title="Data source">
          Item metadata, recipes, and artwork are scraped from{" "}
          <a
            href="https://tools.nodiatis.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--color-gold)] hover:underline"
          >
            tools.nodiatis.com
          </a>
          . This project is not affiliated with Glitchless or Nodiatis.
        </InfoCard>
        <InfoCard title="Open source">
          The code, scrapers, and data are public. PRs and bug reports welcome.
        </InfoCard>
      </section>

      <section className="mt-12 border-t border-[var(--color-border)] pt-8">
        <h2 className="font-[family-name:var(--font-display-loaded)] text-xl text-[var(--color-fg-2)] mb-4">
          Credits
        </h2>
        <ul className="text-sm text-[var(--color-fg-2)] space-y-2">
          <li>
            <span className="text-[var(--color-fg-3)]">Built by</span>{" "}
            <a
              href="https://stefannasev.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-gold)] hover:underline"
            >
              Stefan Nasev
            </a>
          </li>
          <li>
            <span className="text-[var(--color-fg-3)]">Original data tool</span>{" "}
            — the maintainers of tools.nodiatis.com
          </li>
          <li>
            <span className="text-[var(--color-fg-3)]">Game</span>{" "}
            <a
              href="https://www.nodiatis.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-gold)] hover:underline"
            >
              Nodiatis
            </a>{" "}
            — © Glitchless
          </li>
        </ul>
      </section>

      <div className="mt-12 text-center">
        <Link
          href="/"
          className="inline-block text-sm text-[var(--color-gold)] hover:underline"
        >
          ← Back to home
        </Link>
      </div>
    </div>
  );
}

function InfoCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-[var(--color-bg-2)] border border-[var(--color-border)] rounded-lg p-5">
      <h3 className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-fg-3)] mb-2">
        {title}
      </h3>
      <div className="text-sm text-[var(--color-fg-2)] leading-relaxed">
        {children}
      </div>
    </div>
  );
}
