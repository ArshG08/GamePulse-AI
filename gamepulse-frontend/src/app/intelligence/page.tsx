"use client";

import { useState } from "react";
import { BrainCircuit, Loader2, TriangleAlert } from "lucide-react";

import api from "@/services/api";

import Sidebar from "@/components/layout/Sidebar";
import PageHeader, { type ConnectionStatus } from "@/components/shared/PageHeader";
import TelemetryForm from "@/components/intelligence/TelemetryForm";
import IntelligenceResult from "@/components/intelligence/IntelligenceResult";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

import type { IntelligenceFormData } from "@/types/intelligence/form";
import type { IntelligenceResponse } from "@/types/intelligence/intelligence";

/* ── Default form values ─────────────────────────────────────────────────── */

const DEFAULT_FORM: IntelligenceFormData = {
  region: "APAC",
  age_group: "25-34",
  device_tier: "Mid",
  player_type: "Competitive",
  skill_rating: 1500,
  avg_session_duration: 90,
  avg_matches_per_session: 4,
  total_sessions: 40,
  avg_kills: 8,
  avg_deaths: 6,
  avg_assists: 5,
  win_rate: 0.5,
  avg_fps: 75,
  avg_ping: 60,
  avg_crashes: 0,
  avg_friends_online: 5,
  avg_party_matches: 2,
  avg_guild_activity: 30,
  account_age_days: 180,
};

/* ── Loading skeleton ────────────────────────────────────────────────────── */

function ResultSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-busy="true" aria-label="Generating report">
      <Card className="bg-card/60 backdrop-blur-xl">
        <CardContent className="flex flex-col gap-3 pt-6">
          <Skeleton className="h-4 w-48" />
          <Skeleton className="h-20 w-full rounded-xl" />
        </CardContent>
      </Card>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <Card key={i} className="bg-card/60 backdrop-blur-xl">
            <CardContent className="flex flex-col items-center gap-4 pt-6">
              <Skeleton className="h-3 w-32" />
              <Skeleton className="h-24 w-36 rounded-full" />
              <Skeleton className="h-6 w-24 rounded-full" />
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {Array.from({ length: 2 }).map((_, i) => (
          <Card key={i} className="bg-card/60 backdrop-blur-xl">
            <CardContent className="flex flex-col gap-3 pt-6">
              <Skeleton className="h-4 w-40" />
              <Skeleton className="h-24 w-full rounded-xl" />
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <Card key={i} className="bg-card/60 backdrop-blur-xl">
            <CardContent className="flex flex-col gap-3 pt-6">
              <Skeleton className="h-4 w-36" />
              <Skeleton className="h-16 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ── Empty state ─────────────────────────────────────────────────────────── */

function EmptyState() {
  return (
    <Card className="bg-card/60 backdrop-blur-xl">
      <CardContent className="flex flex-col items-center gap-4 py-16">
        <span className="flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/20">
          <BrainCircuit className="size-8" />
        </span>
        <div className="text-center">
          <p className="text-base font-semibold text-foreground">Ready for Analysis</p>
          <p className="mt-1 max-w-sm text-sm text-muted-foreground">
            Fill in the player telemetry above and click{" "}
            <span className="text-primary">Generate Intelligence Report</span> to run a live
            AI-powered churn prediction.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          {["Churn Probability", "Root Cause", "Segment", "Retention Score", "Recommendations"].map(
            (label) => (
              <span
                key={label}
                className="rounded-full bg-muted/60 px-2.5 py-1 text-[11px] font-medium text-muted-foreground ring-1 ring-white/10"
              >
                {label}
              </span>
            )
          )}
        </div>
      </CardContent>
    </Card>
  );
}

/* ── Page ────────────────────────────────────────────────────────────────── */

export default function IntelligencePage() {
  const [formData, setFormData] = useState<IntelligenceFormData>(DEFAULT_FORM);
  const [result, setResult] = useState<IntelligenceResponse | null>(null);
  const [submittedForm, setSubmittedForm] = useState<IntelligenceFormData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<ConnectionStatus>("online");

  const runAnalysis = (payload: IntelligenceFormData) => {
    setLoading(true);
    setError(null);
    setStatus("checking");

    api
      .post<IntelligenceResponse>("/predict/intelligence", payload)
      .then((response) => {
        setResult(response.data);
        setSubmittedForm(payload);
        setStatus("online");
      })
      .catch((err: unknown) => {
        console.error(err);
        setError(
          "Analysis failed. Check that the backend is running and try again."
        );
        setStatus("offline");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleSubmit = () => {
    runAnalysis({ ...formData });
  };

  const handleRefresh = () => {
    if (submittedForm) {
      runAnalysis({ ...submittedForm });
    }
  };

  return (
    <div className="dark flex min-h-screen bg-background text-foreground">
      <Sidebar />

      <main className="flex-1 space-y-6 p-4 sm:p-6 lg:p-10">
        <PageHeader
          eyebrow="GamePulse AI"
          title="Intelligence Center"
          subtitle="AI-powered player churn prediction and retention intelligence"
          status={status}
          refreshing={loading}
          onRefresh={handleRefresh}
        />

        {error && (
          <Alert variant="destructive" className="bg-card/60 backdrop-blur-xl">
            <TriangleAlert />
            <AlertTitle>Analysis failed</AlertTitle>
            <AlertDescription className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <span>{error}</span>
              <Button
                size="sm"
                variant="outline"
                onClick={handleSubmit}
                disabled={loading}
              >
                Retry
              </Button>
            </AlertDescription>
          </Alert>
        )}

        {/* Telemetry form — always visible */}
        <div>
          <h2 className="mb-4 text-lg font-semibold text-foreground">Player Telemetry</h2>
          <TelemetryForm
            formData={formData}
            onChange={setFormData}
            disabled={loading}
          />
        </div>

        {/* Generate button */}
        <div className="flex justify-center">
          <Button
            size="lg"
            onClick={handleSubmit}
            disabled={loading}
            className="gap-2 px-10 py-6 text-base font-semibold shadow-lg shadow-primary/20 transition-all duration-300 hover:scale-[1.02] hover:shadow-primary/40"
          >
            {loading ? (
              <>
                <Loader2 className="size-5 animate-spin" />
                Generating Intelligence Report…
              </>
            ) : (
              <>
                <BrainCircuit className="size-5" />
                Generate Intelligence Report
              </>
            )}
          </Button>
        </div>

        {/* Result area */}
        <div>
          {loading ? (
            <ResultSkeleton />
          ) : result && submittedForm ? (
            <>
              <h2 className="mb-4 text-lg font-semibold text-foreground">Intelligence Report</h2>
              <IntelligenceResult result={result} formData={submittedForm} />
            </>
          ) : (
            !error && <EmptyState />
          )}
        </div>
      </main>
    </div>
  );
}
