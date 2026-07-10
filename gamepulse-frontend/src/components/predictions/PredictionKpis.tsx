import { Activity, ShieldAlert, TrendingDown, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import type { Prediction } from "@/types/prediction";

type Tone = "positive" | "warning" | "negative" | "neutral";

interface KpiCardProps {
  title: string;
  value: string;
  hint: string;
  icon: LucideIcon;
  tone: Tone;
}

const ICON_STYLES: Record<Tone, string> = {
  positive: "bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20",
  warning:  "bg-amber-500/10  text-amber-400  ring-1 ring-amber-500/20",
  negative: "bg-rose-500/10   text-rose-400   ring-1 ring-rose-500/20",
  neutral:  "bg-primary/10    text-primary    ring-1 ring-primary/20",
};

function KpiCard({ title, value, hint, icon: Icon, tone }: KpiCardProps) {
  return (
    <Card className="group relative overflow-hidden bg-card/60 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20 hover:ring-primary/30">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-10 -right-10 size-32 rounded-full bg-primary/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
      />
      <CardContent className="relative flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {title}
          </span>
          <span className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${ICON_STYLES[tone]}`}>
            <Icon className="size-4.5" />
          </span>
        </div>
        <p className="text-3xl font-semibold tracking-tight tabular-nums text-foreground">{value}</p>
        <p className="text-xs text-muted-foreground">{hint}</p>
      </CardContent>
    </Card>
  );
}

interface Props {
  predictions: Prediction[];
}

export default function PredictionKpis({ predictions }: Props) {
  const total = predictions.length;

  const critical = predictions.filter((p) => p.priority === "CRITICAL").length;
  const criticalPct = total > 0 ? (critical / total) * 100 : 0;

  const avgChurn =
    total > 0 ? predictions.reduce((s, p) => s + p.churn_probability, 0) / total : 0;

  const avgRetention =
    total > 0 ? predictions.reduce((s, p) => s + p.retention_score, 0) / total : 0;

  const churnTone: Tone     = avgChurn >= 0.7 ? "negative" : avgChurn >= 0.4 ? "warning" : "positive";
  const retentionTone: Tone = avgRetention >= 70 ? "positive" : avgRetention >= 45 ? "warning" : "negative";
  const criticalTone: Tone  = criticalPct >= 20 ? "negative" : criticalPct >= 10 ? "warning" : "positive";

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <KpiCard
        title="Total Players"
        value={total.toLocaleString()}
        hint="All analyzed predictions"
        icon={Users}
        tone="neutral"
      />
      <KpiCard
        title="Critical Risk"
        value={critical.toLocaleString()}
        hint={`${criticalPct.toFixed(1)}% of all players`}
        icon={ShieldAlert}
        tone={criticalTone}
      />
      <KpiCard
        title="Avg Churn Probability"
        value={`${(avgChurn * 100).toFixed(1)}%`}
        hint="Across all analyzed players"
        icon={TrendingDown}
        tone={churnTone}
      />
      <KpiCard
        title="Avg Retention Score"
        value={avgRetention.toFixed(1)}
        hint="Higher score = lower churn risk"
        icon={Activity}
        tone={retentionTone}
      />
    </div>
  );
}
