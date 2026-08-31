"use client";

import { useMemo, useState } from "react";
import { ResearchCard } from "@/components/research-card";
import type { Category, ResearchNote } from "@/lib/types";

const filters: Array<"All" | Category> = ["All", "Macro", "AI", "Markets", "India"];

export function ResearchArchive({ notes }: { notes: ResearchNote[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [visible, setVisible] = useState(6);

  const filtered = useMemo(
    () => (filter === "All" ? notes : notes.filter((note) => note.category === filter)),
    [filter, notes],
  );
  const shown = filtered.slice(0, visible);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => {
              setFilter(item);
              setVisible(6);
            }}
            className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors duration-200 ${
              filter === item
                ? "border-navy bg-navy text-gold"
                : "border-line bg-cream text-muted hover:border-gold hover:text-brass-dark"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((note) => (
          <ResearchCard key={note.id} note={note} />
        ))}
      </div>
      {visible < filtered.length ? (
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => setVisible((count) => count + 6)}
            className="rounded-full bg-navy px-5 py-2.5 text-sm text-gold transition-colors duration-200 hover:bg-teal-deep hover:text-cream"
          >
            Load more
          </button>
        </div>
      ) : null}
    </div>
  );
}
