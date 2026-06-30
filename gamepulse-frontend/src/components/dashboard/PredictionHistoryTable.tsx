import type { Prediction } from "@/types/prediction";

interface Props {
  predictions: Prediction[];
}
import PriorityBadge
from "@/components/ui/PriorityBadge";

export default function PredictionHistoryTable({
  predictions,
}: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6">

      <h2 className="text-2xl font-bold mb-4">
        Prediction History
      </h2>

      <table className="w-full">

        <thead>

          <tr className="border-b">

            <th className="text-left p-3">
              ID
            </th>

            <th className="text-left p-3">
              Segment
            </th>

            <th className="text-left p-3">
              Reason
            </th>

            <th className="text-left p-3">
              Priority
            </th>

            <th className="text-left p-3">
              Retention
            </th>

          </tr>

        </thead>

        <tbody>

          {predictions.map((p) => (

            <tr
              key={p.id}
              className="border-b"
            >

              <td className="p-3">
                {p.id}
              </td>

              <td className="p-3">
                {p.segment_name}
              </td>

              <td className="p-3">
                {p.predicted_reason}
              </td>

              <td className="p-3">

  <PriorityBadge
    priority={p.priority}
  />

</td>

              <td className="p-3">
                {p.retention_score}%
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}