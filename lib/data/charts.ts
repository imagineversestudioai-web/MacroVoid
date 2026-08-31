import type { QuestionChart } from "@/lib/types";

/**
 * Schematic, question-led series. Not a live market data feed.
 * Shapes follow publicly discussed direction of travel; levels are illustrative.
 */
export const charts: QuestionChart[] = [
  {
    id: "ai-capex-vs-power",
    category: "AI",
    question: "Is the scarce input still chips — or has it become power?",
    caption:
      "Schematic: GPU lead-time pressure easing while interconnection wait remains long. Directional, not a vendor forecast.",
    unit: "index (2023 = 100)",
    labels: ["2023", "2024", "2025", "2026"],
    series: [
      { label: "GPU lead-time pressure", points: [100, 132, 118, 96] },
      { label: "Interconnect wait", points: [100, 118, 141, 158] },
    ],
    sourceNote:
      "Schematic compiled from public hyperscaler commentary, ISO queue reports, and vendor lead-time remarks. Not a live series.",
  },
  {
    id: "macro-term-premium",
    category: "Macro",
    question: "Has the bond market started to price a fiscal constraint?",
    caption:
      "Schematic of a rebuilt term premium after the repression years. Level is illustrative; the point is the direction.",
    unit: "index of term-premium pressure",
    labels: ["2019", "2021", "2023", "2025", "2026"],
    series: [{ label: "Term-premium pressure", points: [28, 12, 62, 78, 74] }],
    sourceNote:
      "Schematic informed by ACM / public term-premium estimates and Treasury refunding behaviour. Not a trading series.",
  },
  {
    id: "macro-inflation-gap",
    category: "Macro",
    question: "When PCE undershoots CPI, is that disinflation — or weights?",
    caption:
      "Schematic gap between a CPI-like and PCE-like path. Use it to remember the measurement, not to quote a print.",
    unit: "index of price pressure",
    labels: ["2023", "2024", "2025", "2026"],
    series: [
      { label: "CPI-like", points: [100, 86, 78, 74] },
      { label: "PCE-like", points: [100, 81, 70, 66] },
    ],
    sourceNote:
      "Schematic of a recurring CPI–PCE gap (weights, shelter, formula). Always check the latest BLS and BEA releases.",
  },
  {
    id: "markets-erp-credit",
    category: "Markets",
    question: "Is credit confirming what equities are pricing?",
    caption:
      "Schematic: equity risk compensation thinning while credit compensation stays more disciplined.",
    unit: "index of compensation",
    labels: ["2022", "2023", "2024", "2025", "2026"],
    series: [
      { label: "Equity compensation", points: [100, 78, 62, 54, 48] },
      { label: "Credit compensation", points: [100, 88, 80, 76, 74] },
    ],
    sourceNote:
      "Schematic of relative compensation, not a quoted ERP or OAS print. Compare with public spread and earnings-yield series.",
  },
  {
    id: "india-earnings-vs-multiple",
    category: "India",
    question: "Are earnings doing the work, or is the multiple?",
    caption:
      "Schematic: earnings broadening while the valuation starting point stays rich.",
    unit: "index (2022 = 100)",
    labels: ["2022", "2023", "2024", "2025", "2026"],
    series: [
      { label: "Earnings", points: [100, 112, 128, 141, 152] },
      { label: "Multiple", points: [100, 118, 136, 148, 146] },
    ],
    sourceNote:
      "Schematic of a rising earnings path against a still-elevated multiple. Check NSE/BSE published valuations and results seasons.",
  },
];

export function getChartById(id: string) {
  return charts.find((chart) => chart.id === id);
}

export function getChartsByCategory() {
  return (["Macro", "AI", "Markets", "India"] as const).map((category) => ({
    category,
    items: charts.filter((chart) => chart.category === category),
  }));
}
