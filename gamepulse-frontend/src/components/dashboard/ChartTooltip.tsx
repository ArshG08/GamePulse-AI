import type { TooltipContentProps } from "recharts";

interface ChartDatum {
  name: string;
  value: number;
  fill?: string;
}

/**
 * Custom tooltip content for the dashboard's Recharts charts.
 * Reads the original datum (`entry.payload`) for its fill color so the
 * swatch always matches the Cell/Bar it represents, regardless of how
 * recharts populates `entry.color` for a given chart type.
 */
export function ChartTooltipContent({ active, payload, label }: TooltipContentProps) {
  if (!active || !payload || payload.length === 0) return null;

  const heading = label ?? (payload[0]?.name as string | undefined) ?? "";

  return (
    <div className="min-w-[160px] rounded-lg border border-white/10 bg-popover/95 px-3 py-2 text-xs shadow-xl shadow-black/40 backdrop-blur-md">
      {heading ? (
        <p className="mb-1.5 font-medium text-popover-foreground">{heading}</p>
      ) : null}
      <div className="space-y-1">
        {payload.map((entry, index) => {
          const datum = entry.payload as ChartDatum | undefined;
          const swatch = datum?.fill ?? entry.color ?? "var(--chart-1)";
          const name = String(entry.name ?? datum?.name ?? "");
          const value =
            typeof entry.value === "number" ? entry.value.toLocaleString() : String(entry.value ?? "");

          return (
            <div key={`${name}-${index}`} className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <span
                  className="size-2 shrink-0 rounded-full"
                  style={{ backgroundColor: swatch }}
                />
                {name}
              </span>
              <span className="font-medium text-popover-foreground">{value}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
