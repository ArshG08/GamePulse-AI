import { cn } from "@/lib/utils";

interface ProbabilityBarProps {
  /** 0 – 1 */
  value: number;
  showLabel?: boolean;
  className?: string;
}

export default function ProbabilityBar({ value, showLabel = true, className }: ProbabilityBarProps) {
  const pct = Math.min(100, Math.max(0, value * 100));

  const fillColor =
    pct >= 70 ? "bg-rose-500" : pct >= 40 ? "bg-amber-500" : "bg-emerald-500";

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="relative h-1.5 w-24 shrink-0 overflow-hidden rounded-full bg-white/10">
        <div
          className={cn("h-full rounded-full transition-all duration-500", fillColor)}
          style={{ width: `${pct}%` }}
        />
      </div>
      {showLabel && (
        <span className="w-10 shrink-0 text-right text-xs font-medium tabular-nums text-foreground">
          {pct.toFixed(1)}%
        </span>
      )}
    </div>
  );
}
