import type { Category } from "@/lib/types";

export const categoryTheme: Record<
  Category,
  { accent: string; soft: string; label: string; ink: string }
> = {
  Macro: {
    accent: "bg-burgundy",
    soft: "bg-burgundy/12 text-burgundy",
    label: "text-burgundy",
    ink: "#7a2e3a",
  },
  AI: {
    accent: "bg-teal",
    soft: "bg-teal/12 text-teal-deep",
    label: "text-teal-deep",
    ink: "#1f8a7a",
  },
  Markets: {
    accent: "bg-gold",
    soft: "bg-gold/18 text-brass-dark",
    label: "text-brass-dark",
    ink: "#c9a35a",
  },
  India: {
    accent: "bg-saffron",
    soft: "bg-saffron/15 text-saffron",
    label: "text-saffron",
    ink: "#d4782a",
  },
};

export const loopColors = [
  "text-teal",
  "text-gold",
  "text-burgundy",
  "text-saffron",
  "text-forest",
  "text-brass-dark",
];
