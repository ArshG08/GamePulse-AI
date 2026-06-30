import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface Props {
  priority: string;
}

/**
 * Same props/contract as before (`{ priority: string }`) so existing
 * callers (ResultCard, PredictionHistoryTable, PredictionTable) keep
 * working untouched. Light-mode colors are unchanged from the original
 * implementation; `dark:` variants are additive, so this still renders
 * correctly on the light /predictions and /intelligence pages while
 * picking up the glass-on-slate look inside the dark dashboard.
 */
const STYLES: Record<string, string> = {
  CRITICAL: "bg-red-100 text-red-700 dark:bg-rose-500/15 dark:text-rose-400 dark:ring-1 dark:ring-rose-500/30",
  HIGH: "bg-orange-100 text-orange-700 dark:bg-amber-500/15 dark:text-amber-400 dark:ring-1 dark:ring-amber-500/30",
  MEDIUM: "bg-blue-100 text-blue-700 dark:bg-cyan-500/15 dark:text-cyan-300 dark:ring-1 dark:ring-cyan-500/30",
  LOW: "bg-green-100 text-green-700 dark:bg-emerald-500/15 dark:text-emerald-400 dark:ring-1 dark:ring-emerald-500/30",
};

const FALLBACK =
  "bg-gray-100 text-gray-700 dark:bg-muted dark:text-muted-foreground dark:ring-1 dark:ring-white/10";

export default function PriorityBadge({ priority }: Props) {
  return (
    <Badge className={cn("font-semibold", STYLES[priority] ?? FALLBACK)}>
      {priority}
    </Badge>
  );
}
