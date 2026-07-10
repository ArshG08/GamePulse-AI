import {
  AlertTriangle,
  BarChart3,
  BrainCircuit,
  CheckCircle2,
  Lightbulb,
  MessageSquareText,
  Rocket,
  ShieldAlert,
  Sparkles,
  Target,
  TrendingDown,
  TrendingUp,
  Zap,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import ChurnGauge from "@/components/intelligence/ChurnGauge";
import RecommendationCard from "@/components/intelligence/RecommendationCard";
import TimelineSection, { type TimelineStep } from "@/components/intelligence/TimelineSection";
import ToneBadge, { toneForPriority, type Tone } from "@/components/shared/ToneBadge";

import type { IntelligenceFormData } from "@/types/intelligence/form";
import type { IntelligenceResponse } from "@/types/intelligence/intelligence";

/* ── Types ───────────────────────────────────────────────────────────────── */

type RiskLevel = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";

/* ── Derivation helpers ──────────────────────────────────────────────────── */

function getRiskLevel(prob: number): RiskLevel {
  if (prob >= 0.8) return "CRITICAL";
  if (prob >= 0.6) return "HIGH";
  if (prob >= 0.4) return "MEDIUM";
  return "LOW";
}

function getConfidence(prob: number): number {
  return Math.round(Math.abs(prob - 0.5) * 200);
}

function generateExecutiveSummary(
  result: IntelligenceResponse,
  form: IntelligenceFormData
): string {
  const pct = (result.churn_probability * 100).toFixed(1);
  const willChurn = result.churn_prediction === 1;
  const winPct = (form.win_rate * 100).toFixed(1);
  const riskPhrase =
    result.priority === "CRITICAL"
      ? "an immediate, high-priority risk requiring emergency retention action"
      : result.priority === "HIGH"
      ? "a high-priority risk requiring proactive outreach within 48 hours"
      : result.priority === "MEDIUM"
      ? "a medium-priority concern to be addressed in the next campaign cycle"
      : "a low-priority case suitable for routine monitoring";

  return (
    `This ${form.player_type.toLowerCase()} player from ${form.region} (${form.age_group} age group) ` +
    `has been assessed with a ${pct}% churn probability. ` +
    `The model predicts they ${willChurn ? "will" : "will not"} churn based on current behavioural patterns. ` +
    `With a win rate of ${winPct}% across ${form.total_sessions} total sessions and a primary risk driver ` +
    `of "${result.predicted_reason}", this player is classified in the "${result.segment_name}" retention ` +
    `segment and represents ${riskPhrase}. Recommended action: ${result.recommended_action}.`
  );
}

function generateBusinessImpact(result: IntelligenceResponse): string {
  const pct = (result.churn_probability * 100).toFixed(1);
  if (result.priority === "CRITICAL") {
    return `At ${pct}% churn probability, this player represents an immediate revenue risk. Critical-priority players who disengage typically do not return, making this a high-stakes retention window that demands same-day action.`;
  }
  if (result.priority === "HIGH") {
    return `With a ${pct}% churn probability, this player is at elevated risk of disengaging in the near term. Timely intervention significantly increases retention likelihood and long-term lifetime value.`;
  }
  if (result.priority === "MEDIUM") {
    return `A ${pct}% churn probability indicates moderate risk. While not immediately critical, proactive engagement during this window prevents escalation to high-risk status.`;
  }
  return `At ${pct}% churn probability, this player is relatively stable. Standard retention monitoring is sufficient. Low-risk players are still worth including in periodic engagement campaigns.`;
}

function generateExpectedOutcome(result: IntelligenceResponse): string {
  const retentionGain = Math.round((1 - result.churn_probability) * 30);
  if (result.priority === "CRITICAL" || result.priority === "HIGH") {
    return (
      `Applying the recommended intervention is expected to reduce churn probability by 20–35% ` +
      `for this player profile. With a current retention score of ${result.retention_score}, ` +
      `successful retention could extend active player lifetime by an estimated ${retentionGain}+ days.`
    );
  }
  return (
    `Standard engagement tactics applied to this profile typically yield a 10–20% improvement ` +
    `in retention metrics. With a current score of ${result.retention_score}, this player has ` +
    `solid retention potential with routine care.`
  );
}

function generateRetentionStrategy(
  result: IntelligenceResponse,
  form: IntelligenceFormData
): string {
  const isHighRisk =
    result.priority === "CRITICAL" || result.priority === "HIGH";
  if (isHighRisk) {
    return (
      `${result.recommended_action}. For "${result.segment_name}" segment players like this ` +
      `${form.player_type.toLowerCase()} from ${form.region}, deploy a targeted retention bundle ` +
      `addressing "${result.predicted_reason}" within 24–48 hours. Pair with personalised in-game ` +
      `messaging${result.priority === "CRITICAL" ? " and consider direct community team outreach" : ""}.`
    );
  }
  return (
    `${result.recommended_action}. Include this player in the next "${result.segment_name}" segment campaign. ` +
    `Given their ${form.player_type.toLowerCase()} profile and ${form.region} region, tailor engagement ` +
    `content to their playstyle and local gaming culture.`
  );
}

function getKeyBehaviourIndicators(form: IntelligenceFormData): string[] {
  const kdr =
    form.avg_deaths > 0 ? (form.avg_kills / form.avg_deaths).toFixed(2) : "N/A";
  return [
    `KD Ratio ${kdr}  ·  ${form.avg_kills} avg kills / ${form.avg_deaths} avg deaths`,
    `Win Rate ${(form.win_rate * 100).toFixed(1)}%  ·  ${form.total_sessions} total sessions`,
    `Session length ${form.avg_session_duration} min  ·  ${form.avg_matches_per_session} matches/session`,
    `Account age ${form.account_age_days} days (${(form.account_age_days / 365).toFixed(1)} yr)`,
    `${form.avg_friends_online} friends online avg  ·  ${form.avg_party_matches} party matches/session`,
    `Guild activity score ${form.avg_guild_activity}`,
  ];
}

function getRiskFactors(form: IntelligenceFormData): string[] {
  const factors: string[] = [];
  if (form.win_rate < 0.4)
    factors.push(`Low win rate (${(form.win_rate * 100).toFixed(1)}%) — possible skill frustration`);
  if (form.avg_ping > 100)
    factors.push(`High ping ${form.avg_ping}ms — degraded match experience`);
  if (form.avg_fps < 45)
    factors.push(`Low FPS ${form.avg_fps} — poor performance on current device`);
  if (form.avg_crashes > 0.5)
    factors.push(`Frequent crashes (${form.avg_crashes}/session) — disrupted gameplay`);
  if (form.avg_friends_online < 2)
    factors.push(`Isolated player — ${form.avg_friends_online} friends online (low social retention lever)`);
  if (form.avg_guild_activity < 20)
    factors.push(`Minimal guild engagement (${form.avg_guild_activity}) — not community-invested`);
  if (form.avg_session_duration < 30)
    factors.push(`Short sessions (${form.avg_session_duration} min) — possible low engagement`);
  if (form.total_sessions < 20)
    factors.push(`Only ${form.total_sessions} total sessions — limited platform investment`);
  return factors.length > 0 ? factors : ["No significant technical risk factors detected."];
}

function getOpportunityIndicators(form: IntelligenceFormData): string[] {
  const ops: string[] = [];
  if (form.win_rate > 0.55)
    ops.push(`Above-average win rate ${(form.win_rate * 100).toFixed(1)}% — competitive motivation lever`);
  if (form.avg_fps >= 90)
    ops.push(`High FPS ${form.avg_fps} — excellent technical setup`);
  if (form.avg_friends_online >= 5)
    ops.push(`Strong social graph — ${form.avg_friends_online} friends online`);
  if (form.avg_guild_activity >= 50)
    ops.push(`Active guild participation (${form.avg_guild_activity}) — community-invested`);
  if (form.avg_party_matches > 3)
    ops.push(`Frequent party play (${form.avg_party_matches}/session) — social incentives effective`);
  if (form.account_age_days > 365)
    ops.push(`Long-standing account (${form.account_age_days} days) — significant platform investment`);
  if (form.total_sessions > 80)
    ops.push(`High session count (${form.total_sessions}) — habitual player profile`);
  return ops.length > 0 ? ops : ["Standard engagement profile — conventional retention campaigns apply."];
}

function getTimeline(priority: string): TimelineStep[] {
  const done: TimelineStep = {
    label: "Risk Signal Detected",
    timeframe: "Now",
    status: "done",
  };
  if (priority === "CRITICAL") {
    return [
      done,
      { label: "Emergency Retention Intervention", timeframe: "Within 24 hours", status: "urgent" },
      { label: "Outcome Assessment", timeframe: "72 hours", status: "pending" },
      { label: "Long-term Monitoring", timeframe: "7 days", status: "pending" },
    ];
  }
  if (priority === "HIGH") {
    return [
      done,
      { label: "Priority Outreach Campaign", timeframe: "Within 48 hours", status: "urgent" },
      { label: "Engagement Follow-up", timeframe: "7 days", status: "pending" },
      { label: "Retention Review", timeframe: "14 days", status: "pending" },
    ];
  }
  if (priority === "MEDIUM") {
    return [
      done,
      { label: "Add to Segment Campaign", timeframe: "Within 7 days", status: "pending" },
      { label: "Metric Review", timeframe: "14 days", status: "pending" },
      { label: "Quarterly Retention Audit", timeframe: "30 days", status: "pending" },
    ];
  }
  return [
    done,
    { label: "Include in Routine Campaign", timeframe: "Next 30 days", status: "pending" },
    { label: "Engagement Check", timeframe: "60 days", status: "pending" },
    { label: "Quarterly Review", timeframe: "90 days", status: "pending" },
  ];
}

/* ── Style maps ──────────────────────────────────────────────────────────── */

const RISK_CHIP: Record<RiskLevel, string> = {
  CRITICAL: "bg-rose-500/15   text-rose-400   ring-1 ring-rose-500/30",
  HIGH:     "bg-amber-500/15  text-amber-400  ring-1 ring-amber-500/30",
  MEDIUM:   "bg-cyan-500/15   text-cyan-300   ring-1 ring-cyan-500/30",
  LOW:      "bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30",
};

/* ── Small layout helpers ────────────────────────────────────────────────── */

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
      {children}
    </p>
  );
}

function IndicatorList({
  items,
  icon: Icon,
  iconClass,
}: {
  items: string[];
  icon: typeof CheckCircle2;
  iconClass: string;
}) {
  return (
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
          <Icon className={cn("mt-0.5 size-3.5 shrink-0", iconClass)} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* ── Main component ──────────────────────────────────────────────────────── */

interface IntelligenceResultProps {
  result: IntelligenceResponse;
  formData: IntelligenceFormData;
}

export default function IntelligenceResult({ result, formData }: IntelligenceResultProps) {
  const riskLevel = getRiskLevel(result.churn_probability);
  const confidence = getConfidence(result.churn_probability);
  const priorityTone: Tone = toneForPriority(result.priority);
  const timeline = getTimeline(result.priority);

  const executiveSummary = generateExecutiveSummary(result, formData);
  const businessImpact = generateBusinessImpact(result);
  const expectedOutcome = generateExpectedOutcome(result);
  const retentionStrategy = generateRetentionStrategy(result, formData);
  const keyIndicators = getKeyBehaviourIndicators(formData);
  const riskFactors = getRiskFactors(formData);
  const opportunities = getOpportunityIndicators(formData);

  const willChurn = result.churn_prediction === 1;

  return (
    <div className="flex flex-col gap-6">

      {/* ── A. Executive Summary ──────────────────────────────────────── */}
      <Card className="bg-card/60 backdrop-blur-xl">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Sparkles className="size-4 text-primary" />
            Executive Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-4">
            <MessageSquareText className="mt-0.5 size-4 shrink-0 text-primary" />
            <p className="text-sm leading-relaxed text-muted-foreground">{executiveSummary}</p>
          </div>
        </CardContent>
      </Card>

      {/* ── B. Key Metrics ───────────────────────────────────────────── */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

        {/* Churn Gauge */}
        <Card className="bg-card/60 backdrop-blur-xl">
          <CardContent className="flex flex-col items-center gap-3 pt-6">
            <SectionLabel>Churn Probability</SectionLabel>
            <ChurnGauge probability={result.churn_probability} />
            <span
              className={cn(
                "mt-1 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
                willChurn
                  ? "bg-rose-500/15 text-rose-400 ring-1 ring-rose-500/30"
                  : "bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30"
              )}
            >
              {willChurn ? (
                <TrendingDown className="size-3" />
              ) : (
                <TrendingUp className="size-3" />
              )}
              {willChurn ? "Predicted to Churn" : "Predicted to Retain"}
            </span>
          </CardContent>
        </Card>

        {/* Retention Score */}
        <Card className="bg-card/60 backdrop-blur-xl">
          <CardContent className="flex flex-col items-center justify-center gap-4 pt-6">
            <SectionLabel>Retention Score</SectionLabel>
            <p
              className={cn(
                "text-5xl font-bold tabular-nums",
                result.retention_score >= 70
                  ? "text-emerald-400"
                  : result.retention_score >= 45
                  ? "text-amber-400"
                  : "text-rose-400"
              )}
            >
              {result.retention_score}
            </p>
            <div className="w-full space-y-1">
              <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-700",
                    result.retention_score >= 70
                      ? "bg-emerald-500"
                      : result.retention_score >= 45
                      ? "bg-amber-500"
                      : "bg-rose-500"
                  )}
                  style={{ width: `${Math.min(100, result.retention_score)}%` }}
                />
              </div>
              <p className="text-center text-[11px] text-muted-foreground">Higher is better</p>
            </div>
          </CardContent>
        </Card>

        {/* Risk overview */}
        <Card className="bg-card/60 backdrop-blur-xl">
          <CardContent className="flex flex-col gap-4 pt-6">
            <SectionLabel>Risk Overview</SectionLabel>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Risk Level</span>
                <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-semibold", RISK_CHIP[riskLevel])}>
                  {riskLevel}
                </span>
              </div>
              <Separator className="bg-white/10" />
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Priority</span>
                <ToneBadge label={result.priority} tone={priorityTone} />
              </div>
              <Separator className="bg-white/10" />
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-muted-foreground">Segment</span>
                <span className="text-right text-xs font-medium text-foreground">
                  {result.segment_name}
                </span>
              </div>
              <Separator className="bg-white/10" />
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Confidence</span>
                <div className="flex items-center gap-2">
                  <div className="h-1.5 w-16 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-700"
                      style={{ width: `${confidence}%` }}
                    />
                  </div>
                  <span className="w-8 text-right text-xs font-semibold tabular-nums text-primary">
                    {confidence}%
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ── C. Root Cause + Recommended Action ───────────────────────── */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Card className="bg-card/60 backdrop-blur-xl">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <AlertTriangle className="size-4 text-amber-400" />
              Root Cause Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
              <p className="text-[11px] font-medium uppercase tracking-wide text-amber-400">
                Primary Churn Driver
              </p>
              <p className="mt-2 text-sm font-medium text-foreground">{result.predicted_reason}</p>
              <p className="mt-2 text-sm text-muted-foreground">
                This factor was the highest-weighted contributor to the churn signal for this
                player&apos;s profile and segment combination.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/60 backdrop-blur-xl">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Target className="size-4 text-cyan-400" />
              Recommended Action
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-4">
              <p className="text-[11px] font-medium uppercase tracking-wide text-cyan-400">
                Intervention
              </p>
              <p className="mt-2 text-sm font-medium text-foreground">{result.recommended_action}</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Apply this action within the intervention window defined by the timeline below for
                maximum retention impact.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ── D. Business Intelligence cards ───────────────────────────── */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <RecommendationCard
          title="Business Impact"
          description={businessImpact}
          icon={BarChart3}
          tone={priorityTone}
          badge={result.priority}
        />
        <RecommendationCard
          title="Expected Outcome"
          description={expectedOutcome}
          icon={Rocket}
          tone="neutral"
        />
        <RecommendationCard
          title="Suggested Retention Strategy"
          description={retentionStrategy}
          icon={Lightbulb}
          tone="positive"
          badge="Strategy"
        />
      </div>

      {/* ── E. Behaviour Indicators ──────────────────────────────────── */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Card className="bg-card/60 backdrop-blur-xl">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-sm">
              <BrainCircuit className="size-4 text-primary" />
              Key Behaviour Indicators
            </CardTitle>
          </CardHeader>
          <CardContent>
            <IndicatorList
              items={keyIndicators}
              icon={CheckCircle2}
              iconClass="text-primary"
            />
          </CardContent>
        </Card>

        <Card className="bg-card/60 backdrop-blur-xl">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-sm">
              <ShieldAlert className="size-4 text-rose-400" />
              Risk Factors
            </CardTitle>
          </CardHeader>
          <CardContent>
            <IndicatorList
              items={riskFactors}
              icon={AlertTriangle}
              iconClass="text-rose-400"
            />
          </CardContent>
        </Card>

        <Card className="bg-card/60 backdrop-blur-xl">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Zap className="size-4 text-emerald-400" />
              Opportunity Indicators
            </CardTitle>
          </CardHeader>
          <CardContent>
            <IndicatorList
              items={opportunities}
              icon={TrendingUp}
              iconClass="text-emerald-400"
            />
          </CardContent>
        </Card>
      </div>

      {/* ── F. Timeline ──────────────────────────────────────────────── */}
      <Card className="bg-card/60 backdrop-blur-xl">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Target className="size-4 text-primary" />
            Intervention Timeline
          </CardTitle>
        </CardHeader>
        <CardContent>
          <TimelineSection steps={timeline} />
        </CardContent>
      </Card>
    </div>
  );
}
