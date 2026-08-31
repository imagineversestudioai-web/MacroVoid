"use client";

import { ProbabilityBar } from "@/components/probability-bar";
import { useCommunityVotes } from "@/lib/interactions";
import type { Probabilities } from "@/lib/types";

export function CommunityView({
  thesisId,
  official,
  seed,
}: {
  thesisId: string;
  official: Probabilities;
  seed: Probabilities;
}) {
  const { votes, choice, vote } = useCommunityVotes(thesisId, seed);

  return (
    <section className="rounded-2xl border border-line bg-cream p-6">
      <p className="text-xs tracking-[0.16em] text-brass-dark uppercase">Community view</p>
      <h2 className="mt-2 font-serif text-2xl">Reader sentiment is not the official thesis</h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
        Votes here never change MacroVoid probabilities. The official view moves only when the desk
        updates the thesis with a date, a prior probability, a new probability, and a reason.
      </p>
      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <div>
          <p className="mb-3 text-sm font-medium">Official probability</p>
          <ProbabilityBar value={official} />
        </div>
        <div>
          <p className="mb-3 text-sm font-medium">Community sentiment</p>
          <ProbabilityBar value={votes} />
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {(
          [
            ["bull", "Bull"],
            ["base", "Base"],
            ["bear", "Bear"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => vote(key)}
            className={`rounded-full border px-4 py-2 text-sm transition-colors duration-200 ${
              choice === key ? "border-navy bg-navy text-cream" : "border-line hover:border-ink"
            }`}
            aria-pressed={choice === key}
          >
            {label}
          </button>
        ))}
      </div>
    </section>
  );
}
