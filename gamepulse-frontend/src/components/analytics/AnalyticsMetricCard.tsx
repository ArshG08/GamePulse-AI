import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight, Minus, TriangleAlert } from "lucide-react";

import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import type { KpiTrend, Tone } from "@/types/analytics";

interface AnalyticsMetricCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  hint?: string;
  trend: KpiTrend;
}

const toneStyles: Record<Tone, { chip: string }> = {
  positive: { chip: "bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20" },
  warning: { chip: "bg-amber-500/10 text-amber-400 ring-1 ring-amber-500/20" },
  negative: { chip: "bg-rose-500/10 text-rose-400 ring-1 ring-rose-500/20" },
  neutral: { chip: "bg-muted/60 text-muted-foreground ring-1 ring-white/10" },
};

const toneIcon: Record<Tone, LucideIcon> = {
  positive: ArrowUpRight,
  warning: TriangleAlert,
  negative: ArrowDownRight,
  neutral: Minus,
};

export default function AnalyticsMetricCard({ title, value, icon: Icon, hint, trend }: AnalyticsMetricCardProps) {
  const TrendIcon = toneIcon[trend.tone];
  const tone = toneStyles[trend.tone];

  return (
    <Card className="group relative overflow-hidden bg-card/60 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20 hover:ring-primary/30">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-10 -right-10 size-32 rounded-full bg-primary/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
      />
      <CardContent className="relative flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            {title}
          </span>
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/20">
            <Icon className="size-4.5" />
          </span>
        </div>

        <p className="truncate text-2xl font-semibold tracking-tight text-foreground" title={value}>
          {value}
        </p>

        <div className="flex items-center justify-between gap-2">
          {hint ? <span className="truncate text-xs text-muted-foreground">{hint}</span> : <span />}
          <span
            className={cn(
              "inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium whitespace-nowrap",
              tone.chip
            )}
          >
            <TrendIcon className="size-3" />
            {trend.label}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
