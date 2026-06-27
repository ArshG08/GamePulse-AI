import {
  IntelligenceResponse
} from "@/types/intelligence/intelligence";
import PriorityBadge
from "@/components/ui/PriorityBadge";

interface Props {
  result: IntelligenceResponse;
}

export default function ResultCard({
  result
}: Props) {

  return (

    <div className="bg-white rounded-2xl shadow-md p-8">

      <h2 className="text-2xl font-bold mb-6">

        Player Intelligence

      </h2>

      <div className="grid grid-cols-2 gap-4">

        <div>
          <strong>
            Churn Probability:
          </strong>

          {" "}
          {(
            result.churn_probability
            * 100
          ).toFixed(2)}
          %
        </div>

        <div>
          <strong>
            Segment:
          </strong>

          {" "}
          {result.segment_name}
        </div>

        <div>
          <strong>
            Reason:
          </strong>

          {" "}
          {result.predicted_reason}
        </div>

        <div>

  <strong>
    Priority:
  </strong>

  <div className="mt-2">

    <PriorityBadge
      priority={result.priority}
    />

  </div>

</div>

        <div>
          <strong>
            Recommendation:
          </strong>

          {" "}
          {result.recommended_action}
        </div>

        <div>
          <strong>
            Retention Score:
          </strong>

          {" "}
          {result.retention_score}
        </div>

      </div>

    </div>

  );
}