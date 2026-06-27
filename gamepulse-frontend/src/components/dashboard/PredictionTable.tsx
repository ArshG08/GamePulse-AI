import { Prediction } from "@/types/prediction";

interface Props {
  data: Prediction[];
}

export default function PredictionTable({
  data
}: Props) {

  return (

    <div className="bg-white rounded-2xl shadow-md p-6">

      <h2 className="text-xl font-bold mb-6">

        Recent Predictions

      </h2>

      <div className="overflow-x-auto">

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

            {
              data.map(
                (row) => (

                  <tr
                    key={row.id}
                    className="border-b"
                  >

                    <td className="p-3">
                      {row.id}
                    </td>

                    <td className="p-3">
                      {row.segment_name}
                    </td>

                    <td className="p-3">
                      {row.predicted_reason}
                    </td>

                    <td className="p-3">
                      {row.priority}
                    </td>

                    <td className="p-3">
                      {row.retention_score}%
                    </td>

                  </tr>

                )
              )
            }

          </tbody>

        </table>

      </div>

    </div>

  );
}