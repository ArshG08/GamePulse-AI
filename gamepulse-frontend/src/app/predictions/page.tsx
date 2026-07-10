"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Download, TriangleAlert } from "lucide-react";

import { getPredictions } from "@/services/predictions";

import Sidebar from "@/components/layout/Sidebar";
import PageHeader, { type ConnectionStatus } from "@/components/shared/PageHeader";
import PredictionKpis from "@/components/predictions/PredictionKpis";
import PredictionFilters from "@/components/predictions/PredictionFilters";
import PredictionsTable from "@/components/predictions/PredictionsTable";
import PlayerDrawer from "@/components/predictions/PlayerDrawer";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

import type { Prediction } from "@/types/prediction";
import {
  DEFAULT_FILTERS,
  DEFAULT_SORT,
  type PredictionFiltersState,
  type SortConfig,
  type SortField,
} from "@/types/predictions-ui";

/* ── CSV export ──────────────────────────────────────────────────────────── */

function exportToCsv(predictions: Prediction[]) {
  const headers = [
    "ID",
    "Region",
    "Player Type",
    "Segment",
    "Root Cause",
    "Priority",
    "Churn Probability",
    "Retention Score",
    "Recommendation",
  ];
  const rows = predictions.map((p) => [
    p.id,
    p.region,
    p.player_type,
    p.segment_name,
    `"${p.predicted_reason.replace(/"/g, '""')}"`,
    p.priority,
    `${(p.churn_probability * 100).toFixed(1)}%`,
    p.retention_score,
    `"${p.recommendation.replace(/"/g, '""')}"`,
  ]);
  const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "gamepulse-predictions.csv";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/* ── Filter logic ────────────────────────────────────────────────────────── */

function applyFilters(
  predictions: Prediction[],
  filters: PredictionFiltersState
): Prediction[] {
  return predictions.filter((p) => {
    if (filters.search) {
      const q = filters.search.toLowerCase();
      const match =
        String(p.id).includes(q) ||
        p.segment_name.toLowerCase().includes(q) ||
        p.predicted_reason.toLowerCase().includes(q) ||
        p.region.toLowerCase().includes(q) ||
        p.player_type.toLowerCase().includes(q);
      if (!match) return false;
    }
    if (filters.region && p.region !== filters.region) return false;
    if (filters.playerType && p.player_type !== filters.playerType) return false;
    if (filters.priority && p.priority !== filters.priority) return false;
    if (filters.churnReason && p.predicted_reason !== filters.churnReason) return false;
    return true;
  });
}

/* ── Skeleton ────────────────────────────────────────────────────────────── */

function KpiSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <Card key={i} className="bg-card/60 backdrop-blur-xl">
          <CardContent className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="size-9 rounded-lg" />
            </div>
            <Skeleton className="h-8 w-20" />
            <Skeleton className="h-3 w-28" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function TableSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-card/60 backdrop-blur-xl">
      <div className="space-y-0 divide-y divide-white/5">
        <div className="flex items-center gap-4 px-4 py-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-3 flex-1" />
          ))}
        </div>
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="flex items-center gap-4 px-4 py-3.5">
            {Array.from({ length: 8 }).map((_, j) => (
              <Skeleton key={j} className="h-4 flex-1" />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Page ────────────────────────────────────────────────────────────────── */

export default function PredictionsPage() {
  const [allPredictions, setAllPredictions] = useState<Prediction[]>([]);
  const [status, setStatus] = useState<ConnectionStatus>("checking");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [filters, setFilters] = useState<PredictionFiltersState>(DEFAULT_FILTERS);
  const [sort, setSort] = useState<SortConfig>(DEFAULT_SORT);
  const [currentPage, setCurrentPage] = useState(0);

  const [selectedPrediction, setSelectedPrediction] = useState<Prediction | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const load = useCallback(() => {
    return getPredictions()
      .then((data) => {
        setAllPredictions(data);
        setStatus("online");
        setError(null);
      })
      .catch((err: unknown) => {
        console.error(err);
        setStatus("offline");
        setError(
          "Couldn't reach the GamePulse backend. Check that the API is running, then refresh."
        );
      })
      .finally(() => {
        setLoading(false);
        setRefreshing(false);
      });
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleRefresh = () => {
    setRefreshing(true);
    setStatus("checking");
    load();
  };

  const handleSort = (field: SortField) => {
    setSort((prev) => ({
      field,
      direction: prev.field === field && prev.direction === "desc" ? "asc" : "desc",
    }));
    setCurrentPage(0);
  };

  const handleFiltersChange = (next: PredictionFiltersState) => {
    setFilters(next);
    setCurrentPage(0);
  };

  const handleSelectRow = (p: Prediction) => {
    setSelectedPrediction(p);
    setDrawerOpen(true);
  };

  const filtered = useMemo(
    () => applyFilters(allPredictions, filters),
    [allPredictions, filters]
  );

  /* Unique option lists — derived from real data */
  const regions     = useMemo(() => [...new Set(allPredictions.map((p) => p.region))].sort(), [allPredictions]);
  const playerTypes = useMemo(() => [...new Set(allPredictions.map((p) => p.player_type))].sort(), [allPredictions]);
  const priorities  = useMemo(() => ["CRITICAL", "HIGH", "MEDIUM", "LOW"].filter((pr) => allPredictions.some((p) => p.priority === pr)), [allPredictions]);
  const churnReasons = useMemo(() => [...new Set(allPredictions.map((p) => p.predicted_reason))].sort(), [allPredictions]);

  const showSkeleton = loading && allPredictions.length === 0;

  return (
    <div className="dark flex min-h-screen bg-background text-foreground">
      <Sidebar />

      <main className="flex-1 space-y-6 p-4 sm:p-6 lg:p-10">
        <PageHeader
          eyebrow="GamePulse AI"
          title="Predictions"
          subtitle="Player churn predictions and risk intelligence"
          status={status}
          refreshing={refreshing}
          onRefresh={handleRefresh}
          actions={
            <Button
              variant="secondary"
              size="sm"
              onClick={() => exportToCsv(filtered)}
              disabled={filtered.length === 0}
              className="gap-1.5"
            >
              <Download className="size-3.5" />
              Export CSV
            </Button>
          }
        />

        {error && (
          <Alert variant="destructive" className="bg-card/60 backdrop-blur-xl">
            <TriangleAlert />
            <AlertTitle>Connection problem</AlertTitle>
            <AlertDescription className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <span>{error}</span>
              <Button
                size="sm"
                variant="outline"
                onClick={handleRefresh}
                disabled={refreshing}
              >
                Try again
              </Button>
            </AlertDescription>
          </Alert>
        )}

        {showSkeleton ? <KpiSkeleton /> : <PredictionKpis predictions={allPredictions} />}

        <PredictionFilters
          filters={filters}
          onChange={handleFiltersChange}
          regions={regions}
          playerTypes={playerTypes}
          priorities={priorities}
          churnReasons={churnReasons}
        />

        {showSkeleton ? (
          <TableSkeleton />
        ) : (
          <PredictionsTable
            predictions={filtered}
            sort={sort}
            onSort={handleSort}
            selectedId={selectedPrediction?.id ?? null}
            onSelect={handleSelectRow}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        )}
      </main>

      <PlayerDrawer
        prediction={selectedPrediction}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  );
}
