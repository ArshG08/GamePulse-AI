import { CheckCircle, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export interface TimelineStep {
  label: string;
  timeframe: string;
  status: "done" | "urgent" | "pending";
}

interface TimelineSectionProps {
  steps: TimelineStep[];
}

const STATUS_DOT: Record<TimelineStep["status"], string> = {
  done:    "bg-primary/20 ring-1 ring-primary/40 text-primary",
  urgent:  "bg-rose-500/20 ring-1 ring-rose-500/40 text-rose-400",
  pending: "bg-muted/60 ring-1 ring-white/10 text-muted-foreground",
};

const LABEL_COLOR: Record<TimelineStep["status"], string> = {
  done:    "text-foreground",
  urgent:  "text-rose-300",
  pending: "text-muted-foreground",
};

export default function TimelineSection({ steps }: TimelineSectionProps) {
  return (
    <div className="flex items-center gap-2">
      <Clock className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" />
      <ol className="flex flex-1 flex-col gap-0">
        {steps.map((step, i) => (
          <li key={i} className="flex items-start gap-3">
            {/* Dot + connector */}
            <div className="relative flex flex-col items-center">
              <span
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center rounded-full",
                  STATUS_DOT[step.status]
                )}
              >
                {step.status === "done" ? (
                  <CheckCircle className="size-3" />
                ) : step.status === "urgent" ? (
                  <span className="size-1.5 animate-pulse rounded-full bg-current" />
                ) : (
                  <span className="size-1.5 rounded-full bg-current opacity-50" />
                )}
              </span>
              {i < steps.length - 1 && (
                <div className="mt-0.5 h-5 w-px bg-white/10" />
              )}
            </div>

            {/* Text */}
            <div className="pb-3 min-w-0">
              <p className={cn("text-sm font-medium leading-tight", LABEL_COLOR[step.status])}>
                {step.label}
              </p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">{step.timeframe}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
