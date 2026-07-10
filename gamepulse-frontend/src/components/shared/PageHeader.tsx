"use client";

import { useMemo } from "react";
import { RefreshCw } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export type ConnectionStatus = "checking" | "online" | "offline";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  status: ConnectionStatus;
  refreshing: boolean;
  onRefresh: () => void;
  actions?: React.ReactNode;
}

const STATUS_CONFIG: Record<ConnectionStatus, { label: string; dot: string; chip: string }> = {
  checking: {
    label: "Connecting…",
    dot: "bg-amber-400",
    chip: "bg-amber-500/10 text-amber-300 ring-1 ring-amber-500/20",
  },
  online: {
    label: "Backend Online",
    dot: "bg-emerald-400",
    chip: "bg-emerald-500/10 text-emerald-300 ring-1 ring-emerald-500/20",
  },
  offline: {
    label: "Backend Unreachable",
    dot: "bg-rose-400",
    chip: "bg-rose-500/10 text-rose-300 ring-1 ring-rose-500/20",
  },
};

export default function PageHeader({
  eyebrow,
  title,
  subtitle,
  status,
  refreshing,
  onRefresh,
  actions,
}: PageHeaderProps) {
  const today = useMemo(
    () =>
      new Date().toLocaleDateString(undefined, {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    []
  );

  const config = STATUS_CONFIG[status];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-card/60 p-6 backdrop-blur-xl sm:p-8">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(600px_circle_at_10%_0%,color-mix(in_oklch,var(--primary)_16%,transparent),transparent_60%)]"
      />
      <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-cyan-400">{eyebrow}</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {title}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
        </div>
        <div className="flex flex-col items-start gap-3 sm:items-end">
          <p className="text-sm text-muted-foreground">{today}</p>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
                config.chip
              )}
            >
              <span
                className={cn(
                  "size-1.5 rounded-full",
                  config.dot,
                  status !== "offline" && "animate-pulse"
                )}
              />
              {config.label}
            </span>
            <Button
              variant="secondary"
              size="sm"
              onClick={onRefresh}
              disabled={refreshing}
              className="gap-1.5"
            >
              <RefreshCw className={cn("size-3.5", refreshing && "animate-spin")} />
              Refresh
            </Button>
            {actions}
          </div>
        </div>
      </div>
    </div>
  );
}
