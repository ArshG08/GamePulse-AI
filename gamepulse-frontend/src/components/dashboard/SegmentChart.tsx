"use client";

import {
  PieChart,
  Pie,
  Tooltip,
  ResponsiveContainer,
  Cell
} from "recharts";

interface Props {

  data: {
    name: string;
    value: number;
  }[];
}

const COLORS = [
  "#2563eb",
  "#7c3aed",
  "#059669",
  "#dc2626",
  "#f59e0b"
];

export default function SegmentChart({
  data
}: Props) {

  return (

    <div className="bg-white rounded-2xl shadow-md p-6 h-[400px]">

      <h2 className="text-xl font-bold mb-4">

        Segment Distribution

      </h2>

      <ResponsiveContainer
        width="100%"
        height="100%"
      >

        <PieChart>

          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={120}
          >

            {
              data.map(
                (_, index) => (

                  <Cell
                    key={index}
                    fill={
                      COLORS[
                        index %
                        COLORS.length
                      ]
                    }
                  />

                )
              )
            }

          </Pie>

          <Tooltip />

        </PieChart>

      </ResponsiveContainer>

    </div>
  );
}