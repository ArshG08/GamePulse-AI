import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight, Minus, TriangleAlert } from "lucide-react";

import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import type { Tone } from "@/lib/insights";

interface Trend {
  label: string;
  tone: Tone;
}

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  hint?: string;
  trend?: Trend;
}

const toneStyles: Record<Tone, { text: string; chip: string }> = {
  positive: {
    text: "text-emerald-400",
    chip: "bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20",
  },
  warning: {
    text: "text-amber-400",
    chip: "bg-amber-500/10 text-amber-400 ring-1 ring-amber-500/20",
  },
  negative: {
    text: "text-rose-400",
    chip: "bg-rose-500/10 text-rose-400 ring-1 ring-rose-500/20",
  },
  neutral: {
    text: "text-muted-foreground",
    chip: "bg-muted/60 text-muted-foreground ring-1 ring-white/10",
  },
};

const toneIcon: Record<Tone, LucideIcon> = {
  positive: ArrowUpRight,
  warning: TriangleAlert,
  negative: ArrowDownRight,
  neutral: Minus,
};

export default function MetricCard({ title, value, icon: Icon, hint, trend }: MetricCardProps) {
  const TrendIcon = trend ? toneIcon[trend.tone] : null;
  const tone = trend ? toneStyles[trend.tone] : null;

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

        <p className="text-3xl font-semibold tracking-tight text-foreground tabular-nums">
          {value}
        </p>

        <div className="flex items-center justify-between gap-2">
          {hint ? <span className="text-xs text-muted-foreground">{hint}</span> : <span />}
          {trend && TrendIcon && tone ? (
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium whitespace-nowrap",
                tone.chip
              )}
            >
              <TrendIcon className="size-3" />
              {trend.label}
            </span>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}
