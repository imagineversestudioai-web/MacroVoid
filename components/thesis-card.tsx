import Link from "next/link";
import { CoverImage } from "@/components/cover-image";
import { ProbabilityBar } from "@/components/probability-bar";
import { categoryTheme } from "@/lib/category";
import type { Thesis } from "@/lib/types";

export function ThesisCard({ thesis }: { thesis: Thesis }) {
  const theme = categoryTheme[thesis.category];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-cream shadow-[0_18px_40px_-28px_rgba(7,16,24,0.45)]">
      <CoverImage
        src={thesis.image}
        alt=""
        className="aspect-[16/8]"
        sizes="(min-width: 1024px) 540px, 100vw"
      />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3 text-[11px] tracking-[0.16em] uppercase">
          <span className={theme.label}>{thesis.category}</span>
          <span className={thesis.status === "active" ? "text-forest" : "text-burgundy"}>
            {thesis.status === "active" ? "Active" : "Invalidated"}
          </span>
        </div>
        <h3 className="mt-3 font-serif text-2xl leading-snug text-balance">
          <Link href={`/theses/${thesis.slug}`} className="hover:text-teal-deep">
            {thesis.title}
          </Link>
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{thesis.currentView}</p>
        <div className="mt-5">
          <ProbabilityBar value={thesis.probabilities} size="sm" />
        </div>
        <p className="mt-4 text-xs text-muted">Horizon: {thesis.timeHorizon}</p>
      </div>
    </article>
  );
}
