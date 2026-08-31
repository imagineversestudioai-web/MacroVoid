import Link from "next/link";
import { Container } from "@/components/container";
import { site } from "@/lib/site";

const columns = [
  {
    title: "Research",
    links: [
      { href: "/research", label: "Archive" },
      { href: "/theses", label: "Active theses" },
      { href: "/theses/tracker", label: "Probability tracker" },
      { href: "/theses/cemetery", label: "Thesis cemetery" },
    ],
  },
  {
    title: "Evidence",
    links: [
      { href: "/data", label: "Data" },
      { href: "/methodology", label: "Methodology" },
      { href: "/about", label: "About" },
    ],
  },
  {
    title: "Read",
    links: [
      { href: "/research/power-is-the-binding-constraint", label: "Featured note" },
      { href: "/theses/ai-capex-stays-elevated-through-2027", label: "AI capex thesis" },
      { href: "/theses/us-core-inflation-above-2-5-through-2026", label: "Inflation thesis" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative mt-20 overflow-hidden bg-navy text-cream">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-teal via-gold to-saffron" />
      <Container className="py-16">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-serif text-3xl leading-tight text-balance sm:text-4xl">
            What changed. What matters. What we&apos;re watching.
          </p>
          <p className="mt-4 text-cream/70">
            A research letter, not a recap of the tape. Probability updates when the evidence moves.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/#newsletter"
              className="rounded-full bg-gold px-5 py-2.5 text-sm text-navy transition-colors duration-200 hover:bg-cream"
            >
              Get the letter
            </Link>
            <Link
              href="/theses"
              className="rounded-full border border-cream/30 px-5 py-2.5 text-sm text-cream transition-colors duration-200 hover:border-cream"
            >
              Active theses
            </Link>
          </div>
        </div>

        <div className="mt-16 grid gap-10 border-t border-cream/10 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-serif text-xl">MacroVoid</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-cream/60">
              Independent macro and market research. Hypotheses, tested. Track record, kept.
            </p>
          </div>
          {columns.map((column) => (
            <div key={column.title}>
              <p className="text-xs tracking-[0.16em] text-gold uppercase">{column.title}</p>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-cream/75 transition-colors duration-200 hover:text-cream"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-cream/10 pt-6 text-sm text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <p>{site.name}</p>
          <p>Demo research archive. Not investment advice.</p>
        </div>
      </Container>
    </footer>
  );
}
