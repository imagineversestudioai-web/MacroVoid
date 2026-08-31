import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { PageIntro } from "@/components/page-intro";
import { ThesisCard } from "@/components/thesis-card";
import { getActiveTheses } from "@/lib/data/theses";

export const metadata: Metadata = {
  title: "Active theses",
  description:
    "MacroVoid’s live thesis database: question, view, bull/base/bear probabilities, invalidation, and a dated update history.",
};

export default function ThesesPage() {
  const active = getActiveTheses();

  return (
    <Container>
      <PageIntro
        eyebrow="Database"
        title="Active theses"
        lede="Each thesis is a living probability. When the view changes, we record the date, the previous probability, the new one, and the reason."
      />
      <p className="mb-10 text-sm text-muted">
        <Link href="/theses/tracker" className="underline decoration-brass/60">
          Probability tracker
        </Link>
        {" · "}
        <Link href="/theses/cemetery" className="underline decoration-brass/60">
          Thesis cemetery
        </Link>
      </p>
      <div className="grid gap-6 lg:grid-cols-2">
        {active.map((thesis) => (
          <ThesisCard key={thesis.id} thesis={thesis} />
        ))}
      </div>
    </Container>
  );
}
