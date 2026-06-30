"use client";

import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { ShieldAlert } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { withChartColors } from "@/lib/chartColors";
import { ChartTooltipContent } from "@/components/dashboard/ChartTooltip";

interface Props {
  data: {
    name: string;
    value: number;
  }[];
}

export default function PriorityChart({ data }: Props) {
  const coloredData = withChartColors(data);

  return (
    <Card className="bg-card/60 backdrop-blur-xl">
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2 text-base">
          <ShieldAlert className="size-4 text-primary" />
          Priority Distribution
        </CardTitle>
      </CardHeader>
      <CardContent className="h-[340px] px-2">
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
                <Cell key={entry.name} fill={entry.fill} stroke="transparent" />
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
      </CardContent>
    </Card>
  );
}
