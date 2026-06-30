import type { DashboardData } from "@/types/dashboard";

/**
 * Every value produced in this module is derived directly from the live
 * `/analytics/dashboard` response. Nothing here is hardcoded or fabricated —
 * where the backend doesn't expose a field we'd need (e.g. a prior period
 * for a true trend delta), we compute an honest, clearly-labelled signal
 * from the current snapshot instead (a share, a threshold, or a transparent
 * formula) rather than inventing a fake history.
 */

export type Tone = "positive" | "warning" | "negative" | "neutral";

export interface Trend {
  label: string;
  tone: Tone;
}

export interface KpiTrends {
  totalPlayers: Trend;
  criticalPlayers: Trend;
  averageRetention: Trend;
  activeSegments: Trend;
}

export interface TopEntry {
  name: string;
  value: number;
}

export interface Insight {
  id: "criticalAttention" | "topReason" | "topSegment" | "opportunity";
  title: string;
  description: string;
  tone: Tone;
}

/** Returns the entry with the highest value in a name->count record, or null if empty. */
export function getTopEntry(record: Record<string, number>): TopEntry | null {
  const entries = Object.entries(record);
  if (entries.length === 0) return null;

  return entries.reduce<TopEntry>(
    (top, [name, value]) => (value > top.value ? { name, value } : top),
    { name: entries[0][0], value: entries[0][1] }
  );
}

/** Share (0-100) of total predictions currently flagged critical. */
export function getCriticalSharePct(data: DashboardData): number {
  const { total_predictions, critical_players } = data.summary;
  if (!total_predictions) return 0;
  return (critical_players / total_predictions) * 100;
}

/** Number of distinct player segments the backend is currently tracking. */
export function getActiveSegmentCount(data: DashboardData): number {
  return Object.keys(data.segments).length;
}

/**
 * Upper-bound estimate of how many average-retention points could be
 * recovered if every currently critical-priority player were stabilized.
 * Formula: criticalShare * (100 - averageRetention) — i.e. the retention
 * gap, weighted by how much of the base is currently at risk. This is a
 * transparent estimate of an upper bound, not a forecast or guarantee.
 */
export function estimateRetentionOpportunity(data: DashboardData): number {
  const { total_predictions, critical_players, average_retention } = data.summary;
  if (!total_predictions) return 0;
  const criticalShare = critical_players / total_predictions;
  const retentionGap = Math.max(0, 100 - average_retention);
  return criticalShare * retentionGap;
}

/** Qualitative read on the average retention score, derived from the value itself. */
function getRetentionTone(averageRetention: number): Trend {
  if (averageRetention >= 70) return { label: "Healthy", tone: "positive" };
  if (averageRetention >= 45) return { label: "Needs attention", tone: "warning" };
  return { label: "At risk", tone: "negative" };
}

/** Tone for a "lower is better" share, e.g. the proportion of critical players. */
function toneForCriticalShare(sharePct: number): Tone {
  if (sharePct >= 20) return "negative";
  if (sharePct >= 10) return "warning";
  return "positive";
}

/**
 * Builds the small contextual indicator shown under each KPI card. These are
 * derived facts about the current snapshot (shares, qualitative thresholds,
 * the largest segment), not invented period-over-period deltas — the backend
 * doesn't return historical data, so we don't pretend it does.
 */
export function getKpiTrends(data: DashboardData): KpiTrends {
  const criticalSharePct = getCriticalSharePct(data);
  const shareTone = toneForCriticalShare(criticalSharePct);
  const topSegment = getTopEntry(data.segments);

  return {
    totalPlayers: {
      label: `${criticalSharePct.toFixed(1)}% flagged critical`,
      tone: shareTone,
    },
    criticalPlayers: {
      label: `${criticalSharePct.toFixed(1)}% of total players`,
      tone: shareTone,
    },
    averageRetention: getRetentionTone(data.summary.average_retention),
    activeSegments: {
      label: topSegment ? `Largest: ${topSegment.name}` : "No segment data",
      tone: "neutral",
    },
  };
}

/**
 * Generates the four AI Insights cards purely from the dashboard payload.
 * Each insight states exactly what it's based on so the derivation stays
 * transparent to anyone reading the UI.
 */
export function generateInsights(data: DashboardData): Insight[] {
  const { total_predictions, critical_players, average_retention } = data.summary;
  const criticalSharePct = getCriticalSharePct(data);
  const topReason = getTopEntry(data.reasons);
  const topSegment = getTopEntry(data.segments);
  const opportunity = estimateRetentionOpportunity(data);

  const reasonTotal = Object.values(data.reasons).reduce((sum, v) => sum + v, 0);
  const reasonSharePct = topReason && reasonTotal > 0 ? (topReason.value / reasonTotal) * 100 : 0;

  const insights: Insight[] = [
    {
      id: "criticalAttention",
      title: "High-risk players",
      description:
        critical_players > 0
          ? `${critical_players.toLocaleString()} player${critical_players === 1 ? "" : "s"} ` +
            `(${criticalSharePct.toFixed(1)}% of ${total_predictions.toLocaleString()} analyzed) are flagged critical and need immediate retention outreach.`
          : "No players are currently flagged critical — the player base looks stable.",
      tone: toneForCriticalShare(criticalSharePct),
    },
    {
      id: "topReason",
      title: "Leading churn driver",
      description: topReason
        ? `"${topReason.name}" is the most common churn reason, cited in ${topReason.value.toLocaleString()} prediction${topReason.value === 1 ? "" : "s"} (${reasonSharePct.toFixed(1)}% of reasons logged).`
        : "Not enough churn-reason data has been logged yet.",
      tone: "warning",
    },
    {
      id: "topSegment",
      title: "Highest-exposure segment",
      description: topSegment
        ? `"${topSegment.name}" is the largest player segment with ${topSegment.value.toLocaleString()} players — the greatest aggregate exposure to churn risk by volume.`
        : "Not enough segment data has been logged yet.",
      tone: "neutral",
    },
    {
      id: "opportunity",
      title: "Retention opportunity",
      description:
        opportunity > 0
          ? `Stabilizing currently critical-priority players could lift average retention by up to ~${opportunity.toFixed(1)} points, from ${average_retention.toFixed(1)}% toward ${(average_retention + opportunity).toFixed(1)}%.`
          : "No upside is currently estimated — critical-player share is already low.",
      tone: "positive",
    },
  ];

  return insights;
}
