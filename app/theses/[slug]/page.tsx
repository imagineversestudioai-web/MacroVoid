import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CommunityView } from "@/components/community-view";
import { Container } from "@/components/container";
import { CoverImage } from "@/components/cover-image";
import { ProbabilityBar } from "@/components/probability-bar";
import { categoryTheme } from "@/lib/category";
import { ProbabilityChart } from "@/components/probability-chart";
import { getResearchByThesis } from "@/lib/data/research";
import { getThesisBySlug, theses } from "@/lib/data/theses";
import { formatDate } from "@/lib/format";

export function generateStaticParams() {
  return theses.map((thesis) => ({ slug: thesis.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const thesis = getThesisBySlug(slug);
  if (!thesis) return { title: "Thesis" };
  return {
    title: thesis.title,
    description: thesis.currentView,
  };
}

export default async function ThesisPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const thesis = getThesisBySlug(slug);
  if (!thesis) notFound();
  const related = getResearchByThesis(thesis.id);

  return (
    <Container className="py-12">
      <CoverImage
        src={thesis.image}
        alt=""
        priority
        className="mb-10 aspect-[16/7] rounded-3xl shadow-[0_24px_50px_-28px_rgba(7,16,24,0.55)]"
        sizes="(min-width: 1120px) 1120px, 100vw"
      />
      <p className={`text-xs tracking-[0.18em] uppercase ${categoryTheme[thesis.category].label}`}>
        {thesis.category} · {thesis.status === "active" ? "Active thesis" : "Invalidated"}
      </p>
      <h1 className="mt-3 max-w-4xl font-serif text-4xl leading-[1.15] text-balance sm:text-5xl">
        {thesis.title}
      </h1>
      <p className="mt-4 max-w-3xl text-lg text-muted">{thesis.question}</p>
      <div className="mt-8 max-w-xl">
        <ProbabilityBar value={thesis.probabilities} />
      </div>
      <p className="mt-4 text-sm text-muted">Horizon: {thesis.timeHorizon}</p>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_18rem]">
        <div className="max-w-3xl space-y-10 text-[1.05rem] leading-7">
          <Block title="Initial hypothesis">{thesis.hypothesis}</Block>
          <Block title="Current view">{thesis.currentView}</Block>
          <List title="Facts, data, supporting evidence" items={thesis.evidence} />
          <List title="Counter-evidence" items={thesis.counterEvidence} />
          <List title="Alternative explanations" items={thesis.alternatives} />
          <List title="Historical analogues" items={thesis.historicalAnalogues} />
          <List title="Second-order effects" items={thesis.secondOrderEffects} />
          <List title="Feedback loops" items={thesis.feedbackLoops} />
          <List title="Catalysts" items={thesis.catalysts} />
          <Block title="Invalidation">{thesis.invalidation}</Block>
          <Block title="Market implications">{thesis.marketImplications}</Block>
          {thesis.lesson ? <Block title="What we learned">{thesis.lesson}</Block> : null}
        </div>
        <aside className="space-y-6">
          <div className="rounded-2xl border border-line bg-cream p-5">
            <p className="text-xs tracking-[0.14em] text-muted uppercase">Related research</p>
            <ul className="mt-3 space-y-3">
              {related.map((note) => (
                <li key={note.id}>
                  <Link href={`/research/${note.slug}`} className="text-sm leading-snug hover:underline">
                    {note.title}
                  </Link>
                  <p className="mt-1 text-xs text-muted">{formatDate(note.updatedAt)}</p>
                </li>
              ))}
              {related.length === 0 ? <li className="text-sm text-muted">No linked note yet.</li> : null}
            </ul>
          </div>
        </aside>
      </div>

      <section className="mt-14">
        <h2 className="font-serif text-3xl">Thesis updates</h2>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Every material change records date, previous probability, new probability, and reason.
          Probabilities are living variables.
        </p>
        <div className="mt-6 rounded-2xl border border-line bg-cream p-6">
          <ProbabilityChart updates={thesis.updates} />
        </div>
      </section>

      <div className="mt-10">
        <CommunityView
          thesisId={thesis.id}
          official={thesis.probabilities}
          seed={thesis.communitySeed}
        />
      </div>
    </Container>
  );
}

function Block({ title, children }: { title: string; children: string }) {
  return (
    <section>
      <h2 className="font-serif text-3xl">{title}</h2>
      <p className="mt-4">{children}</p>
    </section>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <section>
      <h2 className="font-serif text-3xl">{title}</h2>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
