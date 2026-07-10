import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import type { Tone } from "@/components/shared/ToneBadge";

interface RecommendationCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  tone: Tone;
  badge?: string;
}

const TONE_ICON: Record<Tone, string> = {
  positive: "bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20",
  warning:  "bg-amber-500/10  text-amber-400  ring-1 ring-amber-500/20",
  negative: "bg-rose-500/10   text-rose-400   ring-1 ring-rose-500/20",
  neutral:  "bg-cyan-500/10   text-cyan-400   ring-1 ring-cyan-500/20",
};

const TONE_BORDER: Record<Tone, string> = {
  positive: "hover:ring-emerald-500/30",
  warning:  "hover:ring-amber-500/30",
  negative: "hover:ring-rose-500/30",
  neutral:  "hover:ring-primary/30",
};

const TONE_BADGE: Record<Tone, string> = {
  positive: "bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20",
  warning:  "bg-amber-500/10  text-amber-400  ring-1 ring-amber-500/20",
  negative: "bg-rose-500/10   text-rose-400   ring-1 ring-rose-500/20",
  neutral:  "bg-cyan-500/10   text-cyan-300   ring-1 ring-cyan-500/20",
};

export default function RecommendationCard({
  title,
  description,
  icon: Icon,
  tone,
  badge,
}: RecommendationCardProps) {
  return (
    <Card
      className={cn(
        "bg-card/60 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20",
        TONE_BORDER[tone]
      )}
    >
      <CardContent className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <span
            className={cn(
              "flex size-9 shrink-0 items-center justify-center rounded-lg",
              TONE_ICON[tone]
            )}
          >
            <Icon className="size-4" />
          </span>
          {badge && (
            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
                TONE_BADGE[tone]
              )}
            >
              {badge}
            </span>
          )}
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">{title}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
        </div>
      </CardContent>
    </Card>
  );
}
