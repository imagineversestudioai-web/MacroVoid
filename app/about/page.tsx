import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { CoverImage } from "@/components/cover-image";
import { PageIntro } from "@/components/page-intro";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "MacroVoid Research is an independent macro and market thesis platform. We don’t publish opinions. We test hypotheses.",
};

export default function AboutPage() {
  return (
    <Container>
      <PageIntro
        eyebrow="Identity"
        title="About MacroVoid"
        lede="An independent research desk for people who want the argument, the probability, and the miss — not a feed of takes."
      />
      <CoverImage
        src="/images/desk.webp"
        alt="A MacroVoid research desk at dusk."
        className="mb-12 aspect-[16/7] rounded-3xl shadow-[0_24px_50px_-28px_rgba(7,16,24,0.5)]"
        sizes="(min-width: 1120px) 1120px, 100vw"
      />
      <div className="max-w-3xl space-y-8 text-lg leading-relaxed">
        <p>
          {site.name} treats market narratives as hypotheses. They are tested against data, opposing
          evidence, historical precedent, probabilities, and real-world outcomes. The long-term asset
          is a living archive with a transparent track record.
        </p>
        <blockquote className="border-l-2 border-gold pl-5 font-serif text-2xl text-teal-deep">
          {site.philosophy}
        </blockquote>
        <p>
          We are not a breaking-news portal, a stock-tip service, a trading-signal dashboard, or a
          data wall. Complexity stays in the research process. The interface stays simple: what is
          the question, what do we think, why, what could prove us wrong, and what it means for
          markets.
        </p>
        <p>
          When we are wrong, the thesis is not deleted. It goes to the{" "}
          <Link href="/theses/cemetery" className="underline decoration-brass/60">
            cemetery
          </Link>
          , with the lesson attached. That is the point of a track record.
        </p>
        <p className="text-base text-muted">
          Deep enough for a professional investor. Simple enough for an intelligent general reader.
          This website MVP is a front-end research archive with local interactions — structured so a
          CMS, auth, and database can be connected later.
        </p>
      </div>
    </Container>
  );
}
