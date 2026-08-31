import type { Probabilities } from "@/lib/types";
import { classNames, formatProb } from "@/lib/format";

export function ProbabilityBar({
  value,
  size = "md",
  labeled = true,
  inverse = false,
}: {
  value: Probabilities;
  size?: "sm" | "md";
  labeled?: boolean;
  inverse?: boolean;
}) {
  const height = size === "sm" ? "h-1.5" : "h-2.5";

  return (
    <div>
      {labeled ? (
        <div
          className={classNames(
            "mb-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] tracking-wide uppercase",
            inverse && "text-cream/80",
          )}
        >
          <span className={inverse ? "text-emerald-200" : "text-bull"}>
            Bull {formatProb(value.bull)}
          </span>
          <span className={inverse ? "text-cream/80" : "text-mid"}>
            Base {formatProb(value.base)}
          </span>
          <span className={inverse ? "text-rose-200" : "text-bear"}>
            Bear {formatProb(value.bear)}
          </span>
        </div>
      ) : null}
      <div
        className={classNames("flex overflow-hidden rounded-full bg-line", height)}
        role="img"
        aria-label={`Bull ${value.bull} percent, base ${value.base} percent, bear ${value.bear} percent`}
      >
        <span className="bg-bull" style={{ width: `${value.bull}%` }} />
        <span className="bg-mid" style={{ width: `${value.base}%` }} />
        <span className="bg-bear" style={{ width: `${value.bear}%` }} />
      </div>
    </div>
  );
}
