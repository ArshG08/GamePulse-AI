"use client";

import { useCallback, useEffect, useState } from "react";
import { Activity, Layers, ShieldAlert, TriangleAlert, Users } from "lucide-react";

import api from "@/services/api";
import { getPredictions } from "@/services/predictions";

import Sidebar from "@/components/layout/Sidebar";
import ExecutiveHeader, { type ConnectionStatus } from "@/components/dashboard/ExecutiveHeader";
import MetricCard from "@/components/dashboard/MetricCard";
import AiInsightsPanel from "@/components/dashboard/AiInsightsPanel";
import SegmentChart from "@/components/dashboard/SegmentChart";
import ReasonChart from "@/components/dashboard/ReasonChart";
import PriorityChart from "@/components/dashboard/PriorityChart";
import PredictionTable from "@/components/dashboard/PredictionTable";
import QuickActions from "@/components/dashboard/QuickActions";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

import { DashboardData } from "@/types/dashboard";
import { Prediction } from "@/types/prediction";
import { generateInsights, getActiveSegmentCount, getKpiTrends } from "@/lib/insights";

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
            <Skeleton className="h-8 w-24" />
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

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [status, setStatus] = useState<ConnectionStatus>("checking");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadDashboard = useCallback(() => {
    return Promise.all([api.get<DashboardData>("/analytics/dashboard"), getPredictions()])
      .then(([dashboardResponse, predictionsData]) => {
        setData(dashboardResponse.data);
        setPredictions(predictionsData);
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
    loadDashboard();
  }, [loadDashboard]);

  const handleRefresh = () => {
    setRefreshing(true);
    setStatus("checking");
    loadDashboard();
  };

  const segmentData = data
    ? Object.entries(data.segments).map(([name, value]) => ({ name, value }))
    : [];
  const reasonData = data
    ? Object.entries(data.reasons).map(([name, value]) => ({ name, value }))
    : [];
  const priorityData = data
    ? Object.entries(data.priorities).map(([name, value]) => ({ name, value }))
    : [];

  const kpiTrends = data ? getKpiTrends(data) : null;
  const insights = data ? generateInsights(data) : [];
  const activeSegments = data ? getActiveSegmentCount(data) : 0;

  const showSkeleton = loading && !data;

  return (
    <div className="dark flex min-h-screen bg-background text-foreground">
      <Sidebar />

      <main className="flex-1 space-y-6 p-4 sm:p-6 lg:p-10">
        <ExecutiveHeader status={status} refreshing={refreshing} onRefresh={handleRefresh} />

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
          data &&
          kpiTrends && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <MetricCard
                title="Total Players"
                value={data.summary.total_predictions.toLocaleString()}
                icon={Users}
                hint="From predictions processed"
                trend={kpiTrends.totalPlayers}
              />
              <MetricCard
                title="Critical Players"
                value={data.summary.critical_players.toLocaleString()}
                icon={ShieldAlert}
                hint="Require retention action"
                trend={kpiTrends.criticalPlayers}
              />
              <MetricCard
                title="Average Retention"
                value={`${data.summary.average_retention}%`}
                icon={Activity}
                hint="Across all players"
                trend={kpiTrends.averageRetention}
              />
              <MetricCard
                title="Active Segments"
                value={activeSegments}
                icon={Layers}
                hint="Currently tracked"
                trend={kpiTrends.activeSegments}
              />
            </div>
          )
        )}

        {showSkeleton ? (
          <PanelSkeleton />
        ) : (
          data && <AiInsightsPanel insights={insights} />
        )}

        {showSkeleton ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <PanelSkeleton />
            <PanelSkeleton />
            <PanelSkeleton />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <SegmentChart data={segmentData} />
            <ReasonChart data={reasonData} />
            <PriorityChart data={priorityData} />
          </div>
        )}

        {showSkeleton ? (
          <PanelSkeleton className="h-auto" />
        ) : (
          <PredictionTable data={predictions} />
        )}

        <div>
          <h2 className="mb-4 text-lg font-semibold text-foreground">Quick Actions</h2>
          <QuickActions />
        </div>
      </main>
    </div>
  );
}
