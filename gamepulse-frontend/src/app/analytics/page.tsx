"use client";

import { useCallback, useEffect, useState } from "react";
import { Activity, ShieldAlert, TrendingDown, TriangleAlert, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import api from "@/services/api";

import Sidebar from "@/components/layout/Sidebar";
import AnalyticsHeader, { type ConnectionStatus } from "@/components/analytics/AnalyticsHeader";
import AnalyticsMetricCard from "@/components/analytics/AnalyticsMetricCard";
import AnalyticsBarChart from "@/components/analytics/AnalyticsBarChart";
import SegmentAnalysisChart from "@/components/analytics/SegmentAnalysisChart";
import ExecutiveInsightsPanel from "@/components/analytics/ExecutiveInsightsPanel";
import RecommendationCards from "@/components/analytics/RecommendationCards";
import {
  buildExecutiveInsights,
  buildKpis,
  buildRecommendations,
  getTopEntry,
  toNamedValues,
} from "@/components/analytics/deriveAnalytics";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

import type { DashboardData } from "@/types/dashboard";

const KPI_ICONS: LucideIcon[] = [Activity, ShieldAlert, TrendingDown, Users];

function KpiSkeletonGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <Card key={i} className="bg-card/60 backdrop-blur-xl">
          <CardContent className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="size-9 rounded-lg" />
            </div>
            <Skeleton className="h-7 w-24" />
            <Skeleton className="h-4 w-28" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function PanelSkeleton({ className }: { className?: string }) {
  return (
    <Card className={`bg-card/60 backdrop-blur-xl ${className ?? ""}`}>
      <CardContent className="flex h-[340px] flex-col gap-3">
        <Skeleton className="h-5 w-40" />
        <Skeleton className="flex-1 rounded-xl" />
      </CardContent>
    </Card>
  );
}

function CardGridSkeleton({ count }: { count: number }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <Card key={i} className="bg-card/60 backdrop-blur-xl">
          <CardContent className="flex flex-col gap-3">
            <Skeleton className="size-9 rounded-lg" />
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-full" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default function AnalyticsPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [status, setStatus] = useState<ConnectionStatus>("checking");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadAnalytics = useCallback(() => {
    return api
      .get<DashboardData>("/analytics/dashboard")
      .then((response) => {
        setData(response.data);
        setStatus("online");
        setError(null);
      })
      .catch((err: unknown) => {
        console.error(err);
        setStatus("offline");
        setError("Couldn't reach the GamePulse backend. Check that the API is running, then refresh.");
      })
      .finally(() => {
        setLoading(false);
        setRefreshing(false);
      });
  }, []);

  useEffect(() => {
    loadAnalytics();
  }, [loadAnalytics]);

  const handleRefresh = () => {
    setRefreshing(true);
    setStatus("checking");
    loadAnalytics();
  };

  const reasonData = data ? toNamedValues(data.reasons) : [];
  const segmentData = data ? toNamedValues(data.segments) : [];
  const priorityData = data ? toNamedValues(data.priorities) : [];

  const kpis = data ? buildKpis(data) : [];
  const insights = data ? buildExecutiveInsights(data) : [];
  const recommendations = data ? buildRecommendations(data) : [];
  const topSegment = data ? getTopEntry(data.segments) : null;

  const showSkeleton = loading && !data;

  return (
    <div className="dark flex min-h-screen bg-background text-foreground">
      <Sidebar />

      <main className="flex-1 space-y-6 p-4 sm:p-6 lg:p-10">
        <AnalyticsHeader status={status} refreshing={refreshing} onRefresh={handleRefresh} />

        {error && (
          <Alert variant="destructive" className="bg-card/60 backdrop-blur-xl">
            <TriangleAlert />
            <AlertTitle>Connection problem</AlertTitle>
            <AlertDescription className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <span>{error}</span>
              <Button size="sm" variant="outline" onClick={handleRefresh} disabled={refreshing}>
                Try again
              </Button>
            </AlertDescription>
          </Alert>
        )}

        {showSkeleton ? (
          <KpiSkeletonGrid />
        ) : (
          data && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {kpis.map((kpi, index) => (
                <AnalyticsMetricCard
                  key={kpi.id}
                  title={kpi.title}
                  value={kpi.value}
                  hint={kpi.hint}
                  trend={kpi.trend}
                  icon={KPI_ICONS[index] ?? Activity}
                />
              ))}
            </div>
          )
        )}

        <div>
          <h2 className="mb-4 text-lg font-semibold text-foreground">Churn Reason Analysis</h2>
          {showSkeleton ? (
            <PanelSkeleton />
          ) : (
            <AnalyticsBarChart
              title="Churn Reasons"
              icon={TrendingDown}
              data={reasonData}
              emptyLabel="No churn reasons logged yet."
            />
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div>
            <h2 className="mb-4 text-lg font-semibold text-foreground">Player Segment Analysis</h2>
            {showSkeleton ? (
              <PanelSkeleton />
            ) : (
              <SegmentAnalysisChart data={segmentData} topSegment={topSegment} />
            )}
          </div>

          <div>
            <h2 className="mb-4 text-lg font-semibold text-foreground">Priority Distribution</h2>
            {showSkeleton ? (
              <PanelSkeleton />
            ) : (
              <AnalyticsBarChart
                title="Priority Breakdown"
                icon={ShieldAlert}
                data={priorityData}
                emptyLabel="No priority data logged yet."
              />
            )}
          </div>
        </div>

        {showSkeleton ? (
          <PanelSkeleton />
        ) : (
          data && <ExecutiveInsightsPanel insights={insights} />
        )}

        <div>
          <h2 className="mb-4 text-lg font-semibold text-foreground">Business Recommendations</h2>
          {showSkeleton ? (
            <CardGridSkeleton count={3} />
          ) : (
            <RecommendationCards recommendations={recommendations} />
          )}
        </div>
      </main>
    </div>
  );
}
