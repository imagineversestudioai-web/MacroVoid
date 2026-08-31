import type { Metadata } from "next";
import { Container } from "@/components/container";
import { DataChart } from "@/components/data-chart";
import { PageIntro } from "@/components/page-intro";
import { getChartsByCategory } from "@/lib/data/charts";

export const metadata: Metadata = {
  title: "Data",
  description:
    "Question-led charts for macro, AI, markets, and India. Every series answers a question. None of this is a live terminal.",
};

export default function DataPage() {
  const groups = getChartsByCategory();

  return (
    <Container>
      <PageIntro
        eyebrow="Evidence"
        title="Data"
        lede="Every chart is there to answer a question. This is a curated evidence desk, not a Bloomberg wall. Series are schematic, sourced from public releases, and labelled as such."
      />
      <p className="mb-10 max-w-2xl text-sm text-muted">
        Categories: Macro (inflation, PCE, CPI, GDP, employment, rates, liquidity, fiscal);
        AI (capex, data centres, GPU demand, power, productivity, depreciation, financing);
        Markets (equity risk premium, credit, volatility, positioning);
        India (earnings, valuation, liquidity, consumption).
      </p>
      <div className="space-y-14">
        {groups.map((group) => (
          <section key={group.category}>
            <h2 className="font-serif text-3xl">{group.category}</h2>
            <div className="mt-6 grid gap-6">
              {group.items.map((chart) => (
                <DataChart key={chart.id} chart={chart} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </Container>
  );
}
