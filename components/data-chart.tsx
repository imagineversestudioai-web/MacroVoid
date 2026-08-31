import type { QuestionChart } from "@/lib/types";

const palette = ["#153047", "#c9a35a", "#1f8a7a", "#8b3040"];

export function DataChart({ chart }: { chart: QuestionChart }) {
  const width = 720;
  const height = 260;
  const pad = { l: 36, r: 16, t: 18, b: 36 };
  const all = chart.series.flatMap((series) => series.points);
  const min = Math.min(...all) * 0.9;
  const max = Math.max(...all) * 1.05;
  const innerW = width - pad.l - pad.r;
  const innerH = height - pad.t - pad.b;

  const x = (index: number) =>
    pad.l + (index / Math.max(chart.labels.length - 1, 1)) * innerW;
  const y = (value: number) => pad.t + innerH - ((value - min) / (max - min || 1)) * innerH;

  return (
    <figure className="rounded-2xl border border-gold/25 bg-cream p-5 shadow-[0_16px_36px_-26px_rgba(7,16,24,0.45)] sm:p-6">
      <p className="text-xs tracking-[0.16em] text-saffron uppercase">{chart.category}</p>
      <h3 className="mt-2 font-serif text-2xl leading-snug text-balance">{chart.question}</h3>
      <p className="mt-2 max-w-2xl text-sm text-muted">{chart.caption}</p>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="mt-6 h-auto w-full"
        role="img"
        aria-label={chart.question}
      >
        {chart.labels.map((label, index) => (
          <text
            key={label}
            x={x(index)}
            y={height - 10}
            textAnchor="middle"
            fontSize="11"
            fill="#6d675c"
          >
            {label}
          </text>
        ))}
        {chart.series.map((series, seriesIndex) => {
          const d = series.points
            .map((point, index) => `${index === 0 ? "M" : "L"} ${x(index)} ${y(point)}`)
            .join(" ");
          return (
            <g key={series.label}>
              <path d={d} fill="none" stroke={palette[seriesIndex]} strokeWidth="2.25" />
              {series.points.map((point, index) => (
                <circle
                  key={`${series.label}-${index}`}
                  cx={x(index)}
                  cy={y(point)}
                  r="3.5"
                  fill={palette[seriesIndex]}
                />
              ))}
            </g>
          );
        })}
      </svg>
      <div className="mt-3 flex flex-wrap gap-4 text-sm">
        {chart.series.map((series, index) => (
          <span key={series.label} className="inline-flex items-center gap-2">
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ background: palette[index] }}
              aria-hidden
            />
            {series.label}
          </span>
        ))}
      </div>
      <figcaption className="mt-4 border-t border-line pt-3 text-xs leading-relaxed text-muted">
        {chart.sourceNote} Unit: {chart.unit}.
      </figcaption>
    </figure>
  );
}
