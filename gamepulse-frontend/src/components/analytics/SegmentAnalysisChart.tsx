"use client";

import { Users } from "lucide-react";
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { withChartColors } from "@/lib/chartColors";
import { ChartTooltipContent } from "@/components/dashboard/ChartTooltip";
import type { NamedValue } from "@/types/analytics";

interface SegmentAnalysisChartProps {
  data: NamedValue[];
  topSegment: NamedValue | null;
}

export default function SegmentAnalysisChart({ data, topSegment }: SegmentAnalysisChartProps) {
  const coloredData = withChartColors(data);
  const hasData = coloredData.length > 0;
  const total = data.reduce((sum, entry) => sum + entry.value, 0);
  const topSharePct = topSegment && total > 0 ? (topSegment.value / total) * 100 : 0;

  return (
    <Card className="bg-card/60 backdrop-blur-xl">
      <CardHeader className="flex-row items-center justify-between gap-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <Users className="size-4 text-primary" />
          Player Segment Analysis
        </CardTitle>
        {topSegment && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary ring-1 ring-primary/20">
            Top: {topSegment.name} · {topSharePct.toFixed(1)}%
          </span>
        )}
      </CardHeader>
      <CardContent className="h-[340px] px-2">
        {hasData ? (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={coloredData}
                dataKey="value"
                nameKey="name"
                innerRadius={70}
                outerRadius={110}
                paddingAngle={3}
                cornerRadius={6}
                animationDuration={700}
                animationEasing="ease-out"
              >
                {coloredData.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={entry.fill}
                    stroke={entry.name === topSegment?.name ? "var(--foreground)" : "transparent"}
                    strokeWidth={entry.name === topSegment?.name ? 2 : 0}
                  />
                ))}
              </Pie>
              <Tooltip content={(props) => <ChartTooltipContent {...props} />} />
              <Legend
                verticalAlign="bottom"
                height={36}
                iconType="circle"
                iconSize={8}
                wrapperStyle={{ fontSize: 12, color: "var(--muted-foreground)" }}
              />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
            No segment data logged yet.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
