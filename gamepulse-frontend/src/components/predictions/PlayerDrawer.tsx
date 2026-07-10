import {
  Briefcase,
  CheckCircle,
  Clock,
  Globe,
  Layers,
  MessageSquareText,
  ShieldAlert,
  Sparkles,
  Target,
  TrendingDown,
  X,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import ProbabilityBar from "@/components/predictions/ProbabilityBar";
import ToneBadge, { toneForChurn, toneForPriority } from "@/components/shared/ToneBadge";
import type { Tone } from "@/components/shared/ToneBadge";

import type { Prediction } from "@/types/prediction";

interface PlayerDrawerProps {
  prediction: Prediction | null;
  open: boolean;
  onClose: () => void;
}

/* ── Derived data helpers ───────────────────────────────────────────────── */

type RiskLevel = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";

function getRiskLevel(prob: number): RiskLevel {
  if (prob >= 0.8) return "CRITICAL";
  if (prob >= 0.6) return "HIGH";
  if (prob >= 0.4) return "MEDIUM";
  return "LOW";
}

function getConfidence(prob: number): number {
  return Math.round(Math.abs(prob - 0.5) * 200);
}

interface TimelineStep {
  label: string;
  timeframe: string;
  done: boolean;
}

function getTimeline(priority: string): TimelineStep[] {
  const steps: TimelineStep[] = [
    { label: "Risk signal detected", timeframe: "Now", done: true },
  ];
  if (priority === "CRITICAL") {
    steps.push(
      { label: "Immediate retention intervention", timeframe: "Within 24 hours", done: false },
      { label: "Follow-up assessment", timeframe: "72 hours", done: false }
    );
  } else if (priority === "HIGH") {
    steps.push(
      { label: "Proactive outreach campaign", timeframe: "Within 48 hours", done: false },
      { label: "Engagement check", timeframe: "7 days", done: false }
    );
  } else if (priority === "MEDIUM") {
    steps.push(
      { label: "Add to segment campaign", timeframe: "Within 7 days", done: false },
      { label: "Review engagement metrics", timeframe: "14 days", done: false }
    );
  } else {
    steps.push(
      { label: "Include in routine campaign", timeframe: "Next 30 days", done: false },
      { label: "Quarterly retention review", timeframe: "30–90 days", done: false }
    );
  }
  return steps;
}

function generateExecutiveSummary(p: Prediction): string {
  const pct = (p.churn_probability * 100).toFixed(1);
  const risk = getRiskLevel(p.churn_probability).toLowerCase();
  const urgencyPhrase =
    p.priority === "CRITICAL"
      ? "requires an immediate, high-priority retention intervention"
      : p.priority === "HIGH"
      ? "warrants proactive outreach within 48 hours"
      : p.priority === "MEDIUM"
      ? "should be included in the next scheduled campaign"
      : "can be monitored through standard retention workflows";

  return (
    `Player #${p.id} from ${p.region} carries a ${pct}% churn probability, placing them in the ${risk} risk tier. ` +
    `Their primary driver of churn is identified as "${p.predicted_reason}", and they are classified under the ` +
    `"${p.segment_name}" segment. With a retention score of ${p.retention_score}, this player ${urgencyPhrase}. ` +
    `Recommended action: ${p.recommendation}.`
  );
}

/* ── Sub-components ─────────────────────────────────────────────────────── */

function InfoRow({
  icon: Icon,
  label,
  children,
}: {
  icon: LucideIcon;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg bg-white/5 text-muted-foreground">
        <Icon className="size-3.5" />
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
        <div className="mt-0.5 text-sm text-foreground">{children}</div>
      </div>
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
      {children}
    </p>
  );
}

const RISK_CHIP: Record<RiskLevel, string> = {
  CRITICAL: "bg-rose-500/15   text-rose-400   ring-1 ring-rose-500/30",
  HIGH:     "bg-amber-500/15  text-amber-400  ring-1 ring-amber-500/30",
  MEDIUM:   "bg-cyan-500/15   text-cyan-300   ring-1 ring-cyan-500/30",
  LOW:      "bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30",
};

/* ── Main drawer ─────────────────────────────────────────────────────────── */

export default function PlayerDrawer({ prediction, open, onClose }: PlayerDrawerProps) {
  if (!prediction) return null;

  const p = prediction;
  const riskLevel = getRiskLevel(p.churn_probability);
  const confidence = getConfidence(p.churn_probability);
  const timeline = getTimeline(p.priority);
  const summary = generateExecutiveSummary(p);
  const churnPct = (p.churn_probability * 100).toFixed(1);
  const priorityTone: Tone = toneForPriority(p.priority);
  const churnTone: Tone     = toneForChurn(p.churn_probability);

  return (
    <Sheet open={open} onOpenChange={(v) => { if (!v) onClose(); }}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 overflow-y-auto border-white/10 bg-background p-0 sm:max-w-[480px]"
      >
        {/* Header */}
        <SheetHeader className="sticky top-0 z-10 flex-row items-center justify-between border-b border-white/10 bg-background/95 px-5 py-4 backdrop-blur-md">
          <div>
            <p className="text-xs text-muted-foreground">Player Profile</p>
            <SheetTitle className="text-base font-semibold text-foreground">
              Player #{p.id}
            </SheetTitle>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="size-8 shrink-0"
            aria-label="Close"
          >
            <X className="size-4" />
          </Button>
        </SheetHeader>

        <div className="flex flex-col gap-6 px-5 py-5">

          {/* Risk overview chips */}
          <div className="flex flex-wrap gap-2">
            <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold", RISK_CHIP[riskLevel])}>
              <ShieldAlert className="size-3" />
              {riskLevel} risk
            </span>
            <ToneBadge label={`Priority: ${p.priority}`} tone={priorityTone} />
            <ToneBadge label={`Churn: ${churnPct}%`} tone={churnTone} />
          </div>

          <Separator className="bg-white/10" />

          {/* Churn probability + retention */}
          <div>
            <SectionTitle>Risk Signals</SectionTitle>
            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wide mb-2">
                  Churn Probability
                </p>
                <p className="text-2xl font-bold tabular-nums text-foreground">{churnPct}%</p>
                <ProbabilityBar value={p.churn_probability} className="mt-2" />
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wide mb-2">
                  Retention Score
                </p>
                <p
                  className={cn(
                    "text-2xl font-bold tabular-nums",
                    p.retention_score >= 70
                      ? "text-emerald-400"
                      : p.retention_score >= 45
                      ? "text-amber-400"
                      : "text-rose-400"
                  )}
                >
                  {p.retention_score}
                </p>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className={cn(
                      "h-full rounded-full",
                      p.retention_score >= 70
                        ? "bg-emerald-500"
                        : p.retention_score >= 45
                        ? "bg-amber-500"
                        : "bg-rose-500"
                    )}
                    style={{ width: `${Math.min(100, p.retention_score)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Confidence */}
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Zap className="size-4 text-primary" />
              Model confidence
            </div>
            <div className="flex items-center gap-2">
              <div className="h-1.5 w-24 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-primary transition-all"
                  style={{ width: `${confidence}%` }}
                />
              </div>
              <span className="w-10 text-right text-sm font-semibold tabular-nums text-primary">
                {confidence}%
              </span>
            </div>
          </div>

          <Separator className="bg-white/10" />

          {/* Player details */}
          <div>
            <SectionTitle>Player Profile</SectionTitle>
            <div className="mt-3 grid grid-cols-1 gap-3">
              <InfoRow icon={Globe} label="Region">{p.region}</InfoRow>
              <InfoRow icon={Briefcase} label="Player Type">{p.player_type}</InfoRow>
              <InfoRow icon={Layers} label="Segment">{p.segment_name}</InfoRow>
            </div>
          </div>

          <Separator className="bg-white/10" />

          {/* Root cause + recommendation */}
          <div>
            <SectionTitle>Root Cause Analysis</SectionTitle>
            <div className="mt-3 rounded-xl border border-amber-500/20 bg-amber-500/5 p-3">
              <div className="flex items-start gap-2">
                <TrendingDown className="mt-0.5 size-4 shrink-0 text-amber-400" />
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wide text-amber-400">Primary Churn Driver</p>
                  <p className="mt-0.5 text-sm text-foreground">{p.predicted_reason}</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <SectionTitle>Recommended Action</SectionTitle>
            <div className="mt-3 rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-3">
              <div className="flex items-start gap-2">
                <Target className="mt-0.5 size-4 shrink-0 text-cyan-400" />
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wide text-cyan-400">Intervention</p>
                  <p className="mt-0.5 text-sm text-foreground">{p.recommendation}</p>
                </div>
              </div>
            </div>
          </div>

          <Separator className="bg-white/10" />

          {/* Timeline */}
          <div>
            <div className="flex items-center gap-2">
              <SectionTitle>Intervention Timeline</SectionTitle>
              <Clock className="size-3.5 text-muted-foreground" />
            </div>
            <ol className="mt-3 space-y-3">
              {timeline.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="relative mt-0.5 flex flex-col items-center">
                    <span
                      className={cn(
                        "flex size-5 shrink-0 items-center justify-center rounded-full ring-1",
                        step.done
                          ? "bg-primary/20 text-primary ring-primary/30"
                          : "bg-muted/50 text-muted-foreground ring-white/10"
                      )}
                    >
                      {step.done ? (
                        <CheckCircle className="size-3" />
                      ) : (
                        <span className="size-1.5 rounded-full bg-current" />
                      )}
                    </span>
                    {i < timeline.length - 1 && (
                      <div className="mt-1 h-4 w-px bg-white/10" />
                    )}
                  </div>
                  <div className="pb-2">
                    <p className={cn("text-sm", step.done ? "text-foreground" : "text-muted-foreground")}>
                      {step.label}
                    </p>
                    <p className="text-[11px] text-muted-foreground">{step.timeframe}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <Separator className="bg-white/10" />

          {/* Executive summary */}
          <div>
            <div className="flex items-center gap-2">
              <SectionTitle>Executive Summary</SectionTitle>
              <Sparkles className="size-3.5 text-primary" />
            </div>
            <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex items-start gap-2">
                <MessageSquareText className="mt-0.5 size-4 shrink-0 text-primary" />
                <p className="text-sm leading-relaxed text-muted-foreground">{summary}</p>
              </div>
            </div>
          </div>

          {/* Spacer so the last card isn't flush with the bottom */}
          <div className="h-2" />
        </div>
      </SheetContent>
    </Sheet>
  );
}
