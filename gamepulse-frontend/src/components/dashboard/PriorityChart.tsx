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
  "#dc2626",
  "#f59e0b",
  "#2563eb",
  "#16a34a"
];

export default function PriorityChart({
  data
}: Props) {

  return (

    <div className="bg-white rounded-2xl shadow-md p-6 h-[400px]">

      <h2 className="text-xl font-bold mb-4">
        Priority Distribution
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