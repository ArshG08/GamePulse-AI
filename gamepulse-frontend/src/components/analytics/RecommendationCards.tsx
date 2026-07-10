import { Lightbulb } from "lucide-react";

import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import type { RecommendationCard, Tone } from "@/types/analytics";

interface RecommendationCardsProps {
  recommendations: RecommendationCard[];
}

const TONE_STYLES: Record<Tone, { icon: string; border: string }> = {
  positive: { icon: "bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20", border: "hover:ring-emerald-500/30" },
  warning: { icon: "bg-amber-500/10 text-amber-400 ring-1 ring-amber-500/20", border: "hover:ring-amber-500/30" },
  negative: { icon: "bg-rose-500/10 text-rose-400 ring-1 ring-rose-500/20", border: "hover:ring-rose-500/30" },
  neutral: { icon: "bg-cyan-500/10 text-cyan-400 ring-1 ring-cyan-500/20", border: "hover:ring-primary/30" },
};

export default function RecommendationCards({ recommendations }: RecommendationCardsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {recommendations.map((rec) => {
        const tone = TONE_STYLES[rec.tone];

        return (
          <Card
            key={rec.id}
            className={cn(
              "bg-card/60 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20",
              tone.border
            )}
          >
            <CardContent className="flex flex-col gap-3">
              <span className={cn("flex size-9 items-center justify-center rounded-lg", tone.icon)}>
                <Lightbulb className="size-4.5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">{rec.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{rec.description}</p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
