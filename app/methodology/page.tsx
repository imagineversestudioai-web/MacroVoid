import type { Metadata } from "next";
import { Container } from "@/components/container";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = {
  title: "Methodology",
  description:
    "MacroVoid’s research philosophy: level, trend, second derivative; cause through second-order effects; try to kill the thesis; probability, not certainty.",
};

const blocks = [
  {
    title: "Level → Trend → Second derivative",
    body: "A print is a level. Two prints are a trend. The useful question is whether the change in the change has turned. We will not call a regime on a single month.",
    tone: "border-teal text-teal",
  },
  {
    title: "Cause → Transmission → Effect → Second-order → Outcome",
    body: "A rate hike is a cause. Tighter credit is transmission. Weaker capex is an effect. Who inherits the scarcity is second-order. The market price is an outcome, not the start of the chain.",
    tone: "border-gold text-brass-dark",
  },
  {
    title: "Try to kill the thesis",
    body: "Every live thesis has an invalidation. If we cannot write one, we do not publish. Counter-evidence sits next to supporting evidence, not in a footnote.",
    tone: "border-burgundy text-burgundy",
  },
  {
    title: "Probability, not certainty",
    body: "Bull, base, and bear must sum to 100. When they move, we log the date, the previous weights, the new weights, and the reason. Community sentiment is recorded separately and never writes the official view.",
    tone: "border-saffron text-saffron",
  },
];

export default function MethodologyPage() {
  return (
    <Container>
      <PageIntro
        eyebrow="Framework"
        title="Methodology"
        lede="Complexity belongs in the research process. The page is short on purpose. This is how the desk thinks, not a toolkit dump."
      />
      <div className="grid gap-6">
        {blocks.map((block, index) => (
          <section key={block.title} className={`rounded-2xl border-l-4 bg-cream p-7 shadow-[0_16px_36px_-26px_rgba(7,16,24,0.4)] ${block.tone}`}>
            <p className="font-mono text-xs">0{index + 1}</p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl">{block.title}</h2>
            <p className="mt-4 max-w-3xl leading-relaxed">{block.body}</p>
          </section>
        ))}
      </div>
      <section className="mt-10 max-w-3xl">
        <h2 className="font-serif text-3xl">Editorial rules</h2>
        <ul className="mt-4 space-y-3 leading-relaxed text-muted">
          <li>Write like a smart human researcher. Short sentences. Clear claims. Explicit uncertainty.</li>
          <li>Avoid corporate and AI clichés. No “unlock,” no “delve,” no “in today’s fast-paced world.”</li>
          <li>Claims from commentators are claims until independently verified.</li>
          <li>
            Prefer primary sources: Federal Reserve, BEA, BLS, Treasury, ECB, BIS, IMF, company
            filings, earnings calls.
          </li>
          <li>No fake statistics presented as live data. Schematics are labelled as schematics.</li>
        </ul>
      </section>
    </Container>
  );
}
