import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { CoverImage } from "@/components/cover-image";
import { PageIntro } from "@/components/page-intro";
import { getCemeteryTheses } from "@/lib/data/theses";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Thesis cemetery",
  description:
    "Invalidated MacroVoid theses, kept on purpose: what was believed, why, what disproved it, and what was learned.",
};

export default function CemeteryPage() {
  const closed = getCemeteryTheses();

  return (
    <Container>
      <PageIntro
        eyebrow="Track record"
        title="Thesis cemetery"
        lede="Failed theses are not deleted. This is a credibility feature: what we believed, why, what disproved it, and what we learned."
      />
      <div className="space-y-6">
        {closed.map((thesis) => (
          <article key={thesis.id} className="overflow-hidden rounded-2xl border border-line bg-cream shadow-[0_18px_40px_-28px_rgba(7,16,24,0.4)] md:grid md:grid-cols-[16rem_1fr]">
            <CoverImage
              src={thesis.image}
              alt=""
              className="min-h-[180px] md:min-h-full"
              sizes="(min-width: 768px) 256px, 100vw"
            />
            <div className="p-7">
            <p className="text-xs tracking-[0.16em] text-burgundy uppercase">Invalidated</p>
            <h2 className="mt-2 font-serif text-3xl leading-snug text-balance">
              <Link href={`/theses/${thesis.slug}`}>{thesis.title}</Link>
            </h2>
            <p className="mt-3 max-w-3xl text-muted">{thesis.hypothesis}</p>
            <dl className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <dt className="text-sm font-medium">What disproved it</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted">{thesis.invalidation}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium">What we learned</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted">{thesis.lesson}</dd>
              </div>
            </dl>
            <p className="mt-5 text-xs text-muted">
              Closed {formatDate(thesis.updates[thesis.updates.length - 1]?.date ?? thesis.timeHorizon)}
            </p>
            </div>
          </article>
        ))}
      </div>
    </Container>
  );
}
