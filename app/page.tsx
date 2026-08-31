import Link from "next/link";
import { Container } from "@/components/container";
import { CoverImage } from "@/components/cover-image";
import { JsonLd } from "@/components/json-ld";
import { Newsletter } from "@/components/newsletter";
import { ProbabilityBar } from "@/components/probability-bar";
import { ResearchCard } from "@/components/research-card";
import { loopColors } from "@/lib/category";
import { getActiveTheses, getThesisById } from "@/lib/data/theses";
import {
  getCurrentlyResearching,
  getFeaturedResearch,
  getRecentResearch,
} from "@/lib/data/research";
import { formatDate, readingLabel } from "@/lib/format";
import { researchLoop, site } from "@/lib/site";

export default function HomePage() {
  const featured = getFeaturedResearch();
  const current = getCurrentlyResearching();
  const recent = getRecentResearch(3, featured.id);
  const active = getActiveTheses()[0];
  const relatedThesis = featured.relatedThesisId
    ? getThesisById(featured.relatedThesisId)
    : undefined;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: site.name,
          url: site.url,
          description: site.description,
          motto: site.philosophy,
        }}
      />

      <Container>
        <section className="grid gap-10 pt-12 pb-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:pt-16">
          <div>
            <p className="text-xs tracking-[0.2em] text-saffron uppercase">{site.positioning}</p>
            <h1 className="mt-4 font-serif text-4xl leading-[1.12] text-balance sm:text-6xl">
              {site.tagline}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              Market narratives are hypotheses. We test them against data, opposing evidence,
              history, and outcomes — then keep a public probability and a track record.
            </p>
            <p className="mt-4 font-serif text-xl text-teal-deep">{site.philosophy}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/research"
                className="rounded-full bg-navy px-5 py-2.5 text-sm text-cream shadow-[0_10px_24px_-12px_rgba(7,16,24,0.8)] transition-colors duration-200 hover:bg-teal-deep"
              >
                Explore Research
              </Link>
              <Link
                href="/theses"
                className="rounded-full border border-gold bg-gold/15 px-5 py-2.5 text-sm text-brass-dark transition-colors duration-200 hover:bg-gold/30"
              >
                Active Theses
              </Link>
            </div>
          </div>

          {current ? (
            <aside className="group overflow-hidden rounded-2xl border border-line bg-cream shadow-[0_18px_40px_-24px_rgba(7,16,24,0.4)]">
              <CoverImage
                src={current.image}
                alt=""
                className="aspect-[16/8]"
                sizes="(min-width: 1024px) 420px, 100vw"
              />
              <div className="p-6">
                <p className="text-xs tracking-[0.16em] text-teal uppercase">Currently researching</p>
                <h2 className="mt-3 font-serif text-2xl leading-snug">
                  <Link href={`/research/${current.slug}`}>{current.title}</Link>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{current.thesisLine}</p>
                <p className="mt-4 text-xs text-muted">
                  Open file · updated {formatDate(current.updatedAt)}
                </p>
              </div>
            </aside>
          ) : null}
        </section>

        <Link
          href={`/research/${featured.slug}`}
          className="group relative mt-4 block min-h-[420px] overflow-hidden rounded-3xl text-cream shadow-[0_30px_60px_-28px_rgba(7,16,24,0.65)] sm:min-h-[520px]"
        >
          <CoverImage
            src={featured.image}
            alt=""
            priority
            fillParent
            sizes="(min-width: 1120px) 1120px, 100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/55 to-teal-deep/10" />
          <div className="relative z-10 grid h-full min-h-[420px] content-end gap-8 p-7 sm:min-h-[520px] sm:p-10 lg:grid-cols-[1.4fr_0.8fr] lg:p-12">
            <div>
              <p className="text-xs tracking-[0.18em] text-gold uppercase">Featured</p>
              <h2 className="mt-4 font-serif text-3xl leading-[1.15] text-balance sm:text-5xl">
                {featured.title}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-cream/80 sm:text-lg">
                {featured.excerpt}
              </p>
              <p className="mt-6 text-sm text-cream/60">
                {featured.author} · {formatDate(featured.publishedAt)} ·{" "}
                {readingLabel(featured.readingTime)}
              </p>
            </div>
            <div className="flex flex-col justify-between gap-6 lg:items-end lg:text-right">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-gold/20 text-lg text-gold transition-colors duration-200 group-hover:bg-gold group-hover:text-navy">
                →
              </span>
              {relatedThesis ? (
                <div className="w-full max-w-sm lg:ml-auto">
                  <p className="mb-3 text-xs tracking-[0.14em] text-cream/60 uppercase">
                    Related thesis
                  </p>
                  <ProbabilityBar value={relatedThesis.probabilities} inverse />
                </div>
              ) : null}
            </div>
          </div>
        </Link>

        <section className="mt-16">
          <p className="text-xs tracking-[0.16em] text-saffron uppercase">How we think</p>
          <ol className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {researchLoop.map((step, index) => (
              <li
                key={step}
                className="rounded-2xl border border-line bg-cream px-4 py-5 shadow-[0_12px_28px_-22px_rgba(7,16,24,0.45)]"
              >
                <span className={`font-mono text-[11px] ${loopColors[index]}`}>0{index + 1}</span>
                <p className="mt-2 font-serif text-xl">{step}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-16">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-serif text-3xl">Recent research</h2>
            <Link href="/research" className="text-sm text-teal-deep hover:text-navy">
              Full archive
            </Link>
          </div>
          <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {recent.map((note) => (
              <ResearchCard key={note.id} note={note} />
            ))}
          </div>
        </section>

        {active ? (
          <section className="mt-16 overflow-hidden rounded-3xl border border-line bg-cream shadow-[0_24px_50px_-30px_rgba(7,16,24,0.5)] lg:grid lg:grid-cols-[0.9fr_1.1fr]">
            <CoverImage
              src={active.image}
              alt=""
              className="min-h-[240px] lg:min-h-full"
              sizes="(min-width: 1024px) 480px, 100vw"
            />
            <div className="p-7 sm:p-10">
              <p className="text-xs tracking-[0.16em] text-teal uppercase">Active thesis</p>
              <h2 className="mt-3 max-w-3xl font-serif text-3xl leading-snug text-balance sm:text-4xl">
                <Link href={`/theses/${active.slug}`}>{active.title}</Link>
              </h2>
              <p className="mt-4 max-w-3xl leading-relaxed text-muted">{active.currentView}</p>
              <div className="mt-8 max-w-xl">
                <ProbabilityBar value={active.probabilities} />
              </div>
              <div className="mt-8 grid gap-8 md:grid-cols-2">
                <div>
                  <h3 className="text-sm font-medium text-teal-deep">Why</h3>
                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
                    {active.evidence.slice(0, 3).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-burgundy">What could prove us wrong</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{active.invalidation}</p>
                </div>
              </div>
            </div>
          </section>
        ) : null}

        <div className="mt-16">
          <Newsletter />
        </div>
      </Container>
    </>
  );
}
