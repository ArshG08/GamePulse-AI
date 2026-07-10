import type { DashboardData } from "@/types/dashboard";
import type { AnalyticsKpi, ExecutiveInsight, NamedValue, RecommendationCard, Tone } from "@/types/analytics";

/** Converts a name->count record from the dashboard payload into a sorted array recharts can consume. */
export function toNamedValues(record: Record<string, number>): NamedValue[] {
  return Object.entries(record).map(([name, value]) => ({ name, value }));
}

/** Returns the highest-value entry in a name->count record, or null if the record is empty. */
export function getTopEntry(record: Record<string, number>): NamedValue | null {
  const entries = toNamedValues(record);
  if (entries.length === 0) return null;
  return entries.reduce((top, entry) => (entry.value > top.value ? entry : top), entries[0]);
}

function getTotal(record: Record<string, number>): number {
  return Object.values(record).reduce((sum, value) => sum + value, 0);
}

/** Share (0-100) of total predictions currently flagged critical. */
export function getCriticalSharePct(data: DashboardData): number {
  const { total_predictions, critical_players } = data.summary;
  if (!total_predictions) return 0;
  return (critical_players / total_predictions) * 100;
}

function toneForCriticalShare(sharePct: number): Tone {
  if (sharePct >= 20) return "negative";
  if (sharePct >= 10) return "warning";
  return "positive";
}

function toneForRetention(averageRetention: number): Tone {
  if (averageRetention >= 70) return "positive";
  if (averageRetention >= 45) return "warning";
  return "negative";
}

function retentionLabel(tone: Tone): string {
  if (tone === "positive") return "Healthy";
  if (tone === "warning") return "Needs attention";
  return "At risk";
}

/**
 * Builds the four executive KPI cards. Order matches the spec:
 * Average Retention, Critical Players, Top Churn Reason, Highest Risk Segment.
 */
export function buildKpis(data: DashboardData): AnalyticsKpi[] {
  const { total_predictions, critical_players, average_retention } = data.summary;

  const criticalSharePct = getCriticalSharePct(data);
  const criticalTone = toneForCriticalShare(criticalSharePct);
  const retentionTone = toneForRetention(average_retention);

  const topReason = getTopEntry(data.reasons);
  const reasonTotal = getTotal(data.reasons);
  const reasonSharePct = topReason && reasonTotal > 0 ? (topReason.value / reasonTotal) * 100 : 0;

  const topSegment = getTopEntry(data.segments);
  const segmentTotal = getTotal(data.segments);
  const segmentSharePct = topSegment && segmentTotal > 0 ? (topSegment.value / segmentTotal) * 100 : 0;

  return [
    {
      id: "averageRetention",
      title: "Average Retention",
      value: `${average_retention}%`,
      hint: "Across all analyzed players",
      trend: { label: retentionLabel(retentionTone), tone: retentionTone },
    },
    {
      id: "criticalPlayers",
      title: "Critical Players",
      value: critical_players.toLocaleString(),
      hint: `${criticalSharePct.toFixed(1)}% of ${total_predictions.toLocaleString()} total`,
      trend: { label: `${criticalSharePct.toFixed(1)}% flagged`, tone: criticalTone },
    },
    {
      id: "topChurnReason",
      title: "Top Churn Reason",
      value: topReason ? topReason.name : "No data",
      hint: topReason ? `${topReason.value.toLocaleString()} predictions cite this reason` : "No churn reasons logged yet",
      trend: { label: topReason ? `${reasonSharePct.toFixed(1)}% of reasons` : "—", tone: "warning" },
    },
    {
      id: "highestRiskSegment",
      title: "Highest Risk Segment",
      value: topSegment ? topSegment.name : "No data",
      hint: topSegment ? "Largest segment by player volume" : "No segment data logged yet",
      trend: { label: topSegment ? `${segmentSharePct.toFixed(1)}% of players` : "—", tone: "neutral" },
    },
  ];
}

/**
 * Builds the four executive insights, derived directly from the dashboard
 * payload: most common churn reason, largest player segment, highest
 * priority category, and an average retention assessment.
 */
export function buildExecutiveInsights(data: DashboardData): ExecutiveInsight[] {
  const { average_retention } = data.summary;

  const topReason = getTopEntry(data.reasons);
  const reasonTotal = getTotal(data.reasons);
  const reasonSharePct = topReason && reasonTotal > 0 ? (topReason.value / reasonTotal) * 100 : 0;

  const topSegment = getTopEntry(data.segments);
  const segmentTotal = getTotal(data.segments);
  const segmentSharePct = topSegment && segmentTotal > 0 ? (topSegment.value / segmentTotal) * 100 : 0;

  const topPriority = getTopEntry(data.priorities);
  const priorityTotal = getTotal(data.priorities);
  const prioritySharePct = topPriority && priorityTotal > 0 ? (topPriority.value / priorityTotal) * 100 : 0;

  const retentionTone = toneForRetention(average_retention);

  return [
    {
      id: "topReason",
      title: "Most Common Churn Reason",
      description: topReason
        ? `"${topReason.name}" is the leading churn driver, cited in ${topReason.value.toLocaleString()} prediction${topReason.value === 1 ? "" : "s"} (${reasonSharePct.toFixed(1)}% of all reasons logged).`
        : "Not enough churn-reason data has been logged yet.",
      tone: "warning",
    },
    {
      id: "topSegment",
      title: "Largest Player Segment",
      description: topSegment
        ? `"${topSegment.name}" is the largest player segment with ${topSegment.value.toLocaleString()} players (${segmentSharePct.toFixed(1)}% of the segmented base).`
        : "Not enough segment data has been logged yet.",
      tone: "neutral",
    },
    {
      id: "topPriority",
      title: "Highest Priority Category",
      description: topPriority
        ? `"${topPriority.name}" is the most common priority category, covering ${topPriority.value.toLocaleString()} prediction${topPriority.value === 1 ? "" : "s"} (${prioritySharePct.toFixed(1)}% of priorities assigned).`
        : "Not enough priority data has been logged yet.",
      tone: topPriority?.name === "CRITICAL" ? "negative" : topPriority?.name === "HIGH" ? "warning" : "neutral",
    },
    {
      id: "retentionAssessment",
      title: "Average Retention Assessment",
      description: `Average retention sits at ${average_retention}%, which reads as ${retentionLabel(retentionTone).toLowerCase()} given the current player base.`,
      tone: retentionTone,
    },
  ];
}

/**
 * Builds three recommendation cards. Each recommendation is generated from
 * the same top-entry derivations as the insights above — nothing here is a
 * fixed business rule disconnected from what the backend actually returned.
 */
export function buildRecommendations(data: DashboardData): RecommendationCard[] {
  const topSegment = getTopEntry(data.segments);
  const segmentTotal = getTotal(data.segments);
  const segmentSharePct = topSegment && segmentTotal > 0 ? (topSegment.value / segmentTotal) * 100 : 0;

  const topReason = getTopEntry(data.reasons);

  const topPriority = getTopEntry(data.priorities);
  const priorityTone: Tone =
    topPriority?.name === "CRITICAL" ? "negative" : topPriority?.name === "HIGH" ? "warning" : "positive";

  const recommendations: RecommendationCard[] = [];

  recommendations.push({
    id: "segmentFocus",
    title: topSegment ? `Strengthen retention for "${topSegment.name}"` : "Segment focus",
    description: topSegment
      ? `This segment accounts for ${segmentSharePct.toFixed(1)}% of analyzed players. Tailored retention incentives here will reach the broadest share of the base.`
      : "No segment data is available yet to base a recommendation on.",
    tone: "neutral",
  });

  recommendations.push({
    id: "reasonFocus",
    title: topReason ? `Address "${topReason.name}"` : "Churn reason focus",
    description: topReason
      ? `This is the most frequently cited churn reason across predictions. Reducing its impact is likely to have the broadest effect on overall retention.`
      : "No churn-reason data is available yet to base a recommendation on.",
    tone: "warning",
  });

  recommendations.push({
    id: "priorityFocus",
    title: topPriority ? `Plan around "${topPriority.name}" priority players` : "Priority focus",
    description: topPriority
      ? priorityTone === "negative"
        ? `A large share of players fall into the CRITICAL priority tier. Stand up a dedicated retention task force for immediate, high-touch outreach.`
        : priorityTone === "warning"
          ? `HIGH priority players make up the largest tier. Increase monitoring cadence and proactively schedule retention interventions.`
          : `The largest priority tier is "${topPriority.name}". Current retention workflows appear adequate — continue routine monitoring.`
      : "No priority data is available yet to base a recommendation on.",
    tone: priorityTone,
  });

  return recommendations;
}
