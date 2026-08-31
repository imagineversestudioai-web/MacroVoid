import type { ThesisUpdate } from "@/lib/types";
import { formatDate } from "@/lib/format";

export function ProbabilityChart({ updates }: { updates: ThesisUpdate[] }) {
  const history = [...updates].sort((a, b) => +new Date(a.date) - +new Date(b.date));
  if (history.length === 0) {
    return <p className="text-sm text-muted">No probability history yet.</p>;
  }

  const width = 640;
  const height = 220;
  const pad = 28;
  const points = history.map((update, index) => {
    const x = pad + (index / Math.max(history.length - 1, 1)) * (width - pad * 2);
    return {
      date: update.date,
      x,
      bull: { x, y: height - pad - (update.next.bull / 100) * (height - pad * 2) },
      base: { x, y: height - pad - (update.next.base / 100) * (height - pad * 2) },
      bear: { x, y: height - pad - (update.next.bear / 100) * (height - pad * 2) },
    };
  });

  const path = (key: "bull" | "base" | "bear") =>
    points.map((point, index) => `${index === 0 ? "M" : "L"} ${point[key].x} ${point[key].y}`).join(" ");

  return (
    <div>
      <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full" role="img" aria-label="Probability history">
        {[0, 25, 50, 75, 100].map((tick) => {
          const y = height - pad - (tick / 100) * (height - pad * 2);
          return (
            <g key={tick}>
              <line x1={pad} x2={width - pad} y1={y} y2={y} stroke="#d9d0c1" strokeWidth="1" />
              <text x={4} y={y + 4} fontSize="10" fill="#6d675c">
                {tick}
              </text>
            </g>
          );
        })}
        <path d={path("bull")} fill="none" stroke="#1f6b4a" strokeWidth="2.4" />
        <path d={path("base")} fill="none" stroke="#c9a35a" strokeWidth="2.4" />
        <path d={path("bear")} fill="none" stroke="#8b3040" strokeWidth="2.4" />
        {points.map((point) => (
          <g key={point.date}>
            <circle cx={point.bull.x} cy={point.bull.y} r="3.5" fill="#1f6b4a" />
            <circle cx={point.base.x} cy={point.base.y} r="3.5" fill="#c9a35a" />
            <circle cx={point.bear.x} cy={point.bear.y} r="3.5" fill="#8b3040" />
          </g>
        ))}
      </svg>
      <ol className="mt-4 space-y-3">
        {history.map((update) => (
          <li key={update.date} className="grid gap-1 border-t border-line pt-3 sm:grid-cols-[8.5rem_1fr]">
            <p className="font-mono text-xs text-muted">{formatDate(update.date)}</p>
            <div>
              <p className="text-sm">
                {update.previous.base}% base → {update.next.base}% base
              </p>
              <p className="mt-1 text-sm text-muted">{update.reason}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
