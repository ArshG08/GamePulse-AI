/**
 * Types for data DERIVED from the existing GET /analytics/dashboard payload
 * (see src/types/dashboard.ts for the raw API response shape, which this
 * file intentionally does not duplicate — it only adds the extra shapes
 * needed to render KPI cards, executive insights, and recommendations).
 *
 * This file has no dependency on src/lib/insights.ts by design, so the
 * Analytics page stays fully decoupled from the Dashboard's internals.
 */

export type Tone = "positive" | "warning" | "negative" | "neutral";

export interface NamedValue {
  name: string;
  value: number;
}

export interface KpiTrend {
  label: string;
  tone: Tone;
}

export interface AnalyticsKpi {
  id: string;
  title: string;
  value: string;
  hint: string;
  trend: KpiTrend;
}

export interface ExecutiveInsight {
  id: string;
  title: string;
  description: string;
  tone: Tone;
}

export interface RecommendationCard {
  id: string;
  title: string;
  description: string;
  tone: Tone;
}
