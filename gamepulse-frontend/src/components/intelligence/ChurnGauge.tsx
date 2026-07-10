"use client";

import { Cell, Pie, PieChart } from "recharts";
import { cn } from "@/lib/utils";

interface ChurnGaugeProps {
  /** 0 – 1 */
  probability: number;
}

export default function ChurnGauge({ probability }: ChurnGaugeProps) {
  const pct = Math.min(100, Math.max(0, probability * 100));

  const fillColor =
    pct >= 70 ? "var(--chart-5)"
    : pct >= 40 ? "var(--chart-3)"
    : "var(--chart-4)";

  const textColor =
    pct >= 70 ? "text-rose-400"
    : pct >= 40 ? "text-amber-400"
    : "text-emerald-400";

  const label =
    pct >= 70 ? "High Risk"
    : pct >= 40 ? "Medium Risk"
    : "Low Risk";

  const gaugeData = [{ value: pct }, { value: 100 - pct }];

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative">
        <PieChart width={220} height={120}>
          <Pie
            data={gaugeData}
            cx={110}
            cy={110}
            startAngle={180}
            endAngle={0}
            innerRadius={65}
            outerRadius={95}
            dataKey="value"
            paddingAngle={0}
            cornerRadius={4}
            strokeWidth={0}
            animationDuration={900}
            animationEasing="ease-out"
          >
            <Cell fill={fillColor} stroke="transparent" />
            <Cell fill="var(--muted)" stroke="transparent" />
          </Pie>
        </PieChart>
        {/* Overlay text — positioned at the open base of the half-circle */}
        <div className="absolute right-0 bottom-0 left-0 flex flex-col items-center">
          <span className={cn("text-3xl font-bold tabular-nums leading-none", textColor)}>
            {pct.toFixed(1)}%
          </span>
          <span className="mt-0.5 text-[11px] text-muted-foreground">{label}</span>
        </div>
      </div>
    </div>
  );
}
