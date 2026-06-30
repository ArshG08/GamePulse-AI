"use client";

import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { TrendingDown } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { withChartColors } from "@/lib/chartColors";
import { ChartTooltipContent } from "@/components/dashboard/ChartTooltip";

interface Props {
  data: {
    name: string;
    value: number;
  }[];
}

export default function ReasonChart({ data }: Props) {
  const coloredData = withChartColors(data);

  return (
    <Card className="bg-card/60 backdrop-blur-xl">
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2 text-base">
          <TrendingDown className="size-4 text-primary" />
          Churn Reasons
        </CardTitle>
      </CardHeader>
      <CardContent className="h-[340px] px-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={coloredData} margin={{ top: 8, right: 8, bottom: 24, left: 0 }}>
            <CartesianGrid stroke="var(--border)" vertical={false} />
            <XAxis
              dataKey="name"
              tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
              tickLine={false}
              axisLine={{ stroke: "var(--border)" }}
              angle={-12}
              textAnchor="end"
              height={48}
              interval={0}
            />
            <YAxis
              tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
              tickLine={false}
              axisLine={false}
              width={32}
              allowDecimals={false}
            />
            <Tooltip content={(props) => <ChartTooltipContent {...props} />} cursor={{ fill: "var(--muted)", opacity: 0.4 }} />
            <Bar dataKey="value" radius={[6, 6, 0, 0]} animationDuration={700} animationEasing="ease-out" maxBarSize={48}>
              {coloredData.map((entry) => (
                <Cell key={entry.name} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
