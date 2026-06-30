export interface ChartPoint {
  name: string;
  value: number;
}

export interface ColoredChartPoint extends ChartPoint {
  fill: string;
}

/** The five categorical chart colors defined in globals.css (cyan / violet / amber / emerald / rose). */
export const CHART_PALETTE = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
] as const;

/** Attaches a palette color to each data point so Cells, Bars, and tooltips all agree on color. */
export function withChartColors(data: ChartPoint[]): ColoredChartPoint[] {
  return data.map((point, index) => ({
    ...point,
    fill: CHART_PALETTE[index % CHART_PALETTE.length],
  }));
}
