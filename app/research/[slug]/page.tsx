import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CommentSection } from "@/components/comment-section";
import { Container } from "@/components/container";
import { CoverImage } from "@/components/cover-image";
import { DataChart } from "@/components/data-chart";
import { InteractionBar } from "@/components/interaction-bar";
import { JsonLd } from "@/components/json-ld";
import { ProbabilityChart } from "@/components/probability-chart";
import { categoryTheme } from "@/lib/category";
import { getChartById } from "@/lib/data/charts";
import { getResearchBySlug, researchNotes } from "@/lib/data/research";
import { getThesisById } from "@/lib/data/theses";
import { formatDate, readingLabel } from "@/lib/format";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return researchNotes.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const note = getResearchBySlug(slug);
  if (!note) return { title: "Research" };
  return {
    title: note.title,
    description: note.excerpt,
    authors: [{ name: note.author }],
    openGraph: {
      type: "article",
      title: note.title,
      description: note.excerpt,
      publishedTime: note.publishedAt,
      modifiedTime: note.updatedAt,
    },
  };
}

export default async function ResearchArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const note = getResearchBySlug(slug);
  if (!note) notFound();

  const thesis = note.relatedThesisId ? getThesisById(note.relatedThesisId) : undefined;
  const charts = note.chartIds.map(getChartById).filter(Boolean);

  return (
    <Container className="py-12">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: note.title,
          description: note.excerpt,
          datePublished: note.publishedAt,
          dateModified: note.updatedAt,
          author: { "@type": "Organization", name: note.author },
          publisher: { "@type": "Organization", name: site.name },
          articleSection: note.category,
          wordCount: 1200,
        }}
      />

      <article>
        <CoverImage
          src={note.image}
          alt=""
          priority
          className="mb-10 aspect-[16/7] rounded-3xl shadow-[0_24px_50px_-28px_rgba(7,16,24,0.55)]"
          sizes="(min-width: 1120px) 1120px, 100vw"
        />
        <header className="max-w-3xl">
          <p
            className={`w-fit rounded-full px-2.5 py-1 text-xs tracking-[0.18em] uppercase ${categoryTheme[note.category].soft}`}
          >
            {note.category}
          </p>
          <h1 className="mt-3 font-serif text-4xl leading-[1.15] text-balance sm:text-5xl">
            {note.title}
          </h1>
          <p className="mt-4 font-serif text-xl text-teal-deep">{note.thesisLine}</p>
          <p className="mt-6 text-sm text-muted">
            {note.author} · {formatDate(note.publishedAt)} · Updated {formatDate(note.updatedAt)} ·{" "}
            {readingLabel(note.readingTime)}
          </p>
        </header>

        <div className="mt-8 max-w-3xl">
          <InteractionBar researchId={note.id} title={note.title} slug={note.slug} />
        </div>

        <div className="prose-mv mt-12 max-w-3xl space-y-12 text-[1.05rem] leading-7">
          <Section title="The question">{note.sections.question}</Section>
          <Section title="Our view">{note.sections.view}</Section>
          <section>
            <h2 className="font-serif text-3xl">Why / evidence</h2>
            <ul className="mt-4 space-y-3">
              {note.sections.evidence.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <Section title="Counterargument">{note.sections.counterargument}</Section>
          <section>
            <h2 className="font-serif text-3xl">What could change our view?</h2>
            <ul className="mt-4 space-y-3">
              {note.sections.whatCouldChange.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <Section title="Market implications">{note.sections.marketImplications}</Section>
          <Section title="Historical context">{note.sections.historicalContext}</Section>
        </div>

        {charts.length > 0 ? (
          <div className="mt-12 grid gap-6">
            {charts.map((chart) => (chart ? <DataChart key={chart.id} chart={chart} /> : null))}
          </div>
        ) : null}

        {thesis ? (
          <section className="mt-12 max-w-3xl">
            <h2 className="font-serif text-3xl">Probability history</h2>
            <p className="mt-3 text-sm text-muted">
              Official probabilities live on the related thesis,{" "}
              <Link href={`/theses/${thesis.slug}`} className="underline decoration-brass/60">
                {thesis.title}
              </Link>
              . They do not move with comments or community votes.
            </p>
            <div className="mt-6">
              <ProbabilityChart updates={thesis.updates} />
            </div>
          </section>
        ) : null}

        <div className="prose-mv mt-12 max-w-3xl space-y-12 text-[1.05rem] leading-7">
          <Section title="Latest update">{note.sections.latestUpdate}</Section>
          <Section title="Bottom line">{note.sections.bottomLine}</Section>
        </div>

        <aside className="mt-12 max-w-3xl border-t border-line pt-8">
          <h2 className="text-sm font-medium">Sources</h2>
          <ul className="mt-3 space-y-1 text-sm text-muted">
            {note.sources.map((source) => (
              <li key={source.label}>{source.label}</li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted">
            Commentator claims stay claims until independently verified. Prefer primary sources.
          </p>
        </aside>

        <div className="mt-14 max-w-3xl">
          <CommentSection researchId={note.id} />
        </div>
      </article>
    </Container>
  );
}

function Section({ title, children }: { title: string; children: string }) {
  return (
    <section>
      <h2 className="font-serif text-3xl">{title}</h2>
      <p className="mt-4">{children}</p>
    </section>
  );
}
