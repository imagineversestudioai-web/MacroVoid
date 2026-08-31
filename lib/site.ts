export const site = {
  name: "MacroVoid Research",
  shortName: "MacroVoid",
  tagline: "Finding what the market overlooks.",
  positioning: "Independent Macro & Market Research",
  philosophy: "We don't publish opinions. We test hypotheses.",
  description:
    "Independent macro and market thesis research. Narratives are treated as hypotheses and tested against data, opposing evidence, historical precedent, probabilities, and outcomes.",
  url: "https://macrovoid.research",
  locale: "en_US",
  author: {
    name: "MacroVoid Desk",
    role: "Research",
  },
  nav: [
    { href: "/research", label: "Research" },
    { href: "/theses", label: "Theses" },
    { href: "/data", label: "Data" },
    { href: "/methodology", label: "Methodology" },
    { href: "/about", label: "About" },
  ],
} as const;

export const researchLoop = [
  "Question",
  "Evidence",
  "Challenge",
  "Probability",
  "Update",
  "Outcome",
] as const;
