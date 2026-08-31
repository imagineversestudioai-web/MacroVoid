import type { Metadata } from "next";
import { Container } from "@/components/container";
import { PageIntro } from "@/components/page-intro";
import { ResearchArchive } from "@/components/research-archive";
import { researchNotes } from "@/lib/data/research";

export const metadata: Metadata = {
  title: "Research archive",
  description:
    "Long-form MacroVoid research notes. Each note is a tested hypothesis: question, evidence, counterargument, and what would change our view.",
};

export default function ResearchIndexPage() {
  const notes = [...researchNotes].sort(
    (a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt),
  );

  return (
    <Container>
      <PageIntro
        eyebrow="Archive"
        title="Research"
        lede="Notes, not takes. Every piece starts with a question, states a view, shows the evidence, and writes down what would prove us wrong."
      />
      <ResearchArchive notes={notes} />
    </Container>
  );
}
