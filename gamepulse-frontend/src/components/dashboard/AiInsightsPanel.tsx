import { AlertTriangle, Sparkles, Target, TrendingDown, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import type { Insight, Tone } from "@/lib/insights";

interface AiInsightsPanelProps {
  insights: Insight[];
}

const ICONS: Record<Insight["id"], LucideIcon> = {
  criticalAttention: AlertTriangle,
  topReason: TrendingDown,
  topSegment: Users,
  opportunity: Target,
};

const TONE_STYLES: Record<Tone, string> = {
  positive: "bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20",
  warning: "bg-amber-500/10 text-amber-400 ring-1 ring-amber-500/20",
  negative: "bg-rose-500/10 text-rose-400 ring-1 ring-rose-500/20",
  neutral: "bg-cyan-500/10 text-cyan-400 ring-1 ring-cyan-500/20",
};

export default function AiInsightsPanel({ insights }: AiInsightsPanelProps) {
  return (
    <Card className="bg-card/60 backdrop-blur-xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Sparkles className="size-4 text-primary" />
          AI Insights
        </CardTitle>
        <CardDescription>Automatically generated from live prediction data</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {insights.map((insight) => {
            const Icon = ICONS[insight.id];

            return (
              <div
                key={insight.id}
                className="flex gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-4 transition-colors hover:bg-white/[0.04]"
              >
                <span
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-lg",
                    TONE_STYLES[insight.tone]
                  )}
                >
                  <Icon className="size-4.5" />
                </span>
                <div>
                  <p className="text-sm font-medium text-foreground">{insight.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{insight.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
