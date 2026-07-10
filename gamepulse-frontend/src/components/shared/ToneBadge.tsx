import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export type Tone = "positive" | "warning" | "negative" | "neutral";

interface ToneBadgeProps {
  label: string;
  tone: Tone;
  className?: string;
}

const STYLES: Record<Tone, string> = {
  positive: "bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30",
  warning:  "bg-amber-500/15  text-amber-400  ring-1 ring-amber-500/30",
  negative: "bg-rose-500/15   text-rose-400   ring-1 ring-rose-500/30",
  neutral:  "bg-cyan-500/15   text-cyan-300   ring-1 ring-cyan-500/30",
};

export function toneForPriority(priority: string): Tone {
  if (priority === "CRITICAL") return "negative";
  if (priority === "HIGH")     return "warning";
  if (priority === "MEDIUM")   return "neutral";
  return "positive";
}

export function toneForChurn(probability: number): Tone {
  if (probability >= 0.7) return "negative";
  if (probability >= 0.4) return "warning";
  return "positive";
}

export default function ToneBadge({ label, tone, className }: ToneBadgeProps) {
  return (
    <Badge className={cn("font-semibold border-0", STYLES[tone], className)}>
      {label}
    </Badge>
  );
}
