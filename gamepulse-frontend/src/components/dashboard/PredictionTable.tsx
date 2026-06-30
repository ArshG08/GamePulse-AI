import { ClipboardList } from "lucide-react";

import { Prediction } from "@/types/prediction";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import PriorityBadge from "@/components/ui/PriorityBadge";

interface Props {
  data: Prediction[];
}

export default function PredictionTable({ data }: Props) {
  return (
    <Card className="overflow-hidden bg-card/60 backdrop-blur-xl">
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2 text-base">
          <ClipboardList className="size-4 text-primary" />
          Recent Predictions
        </CardTitle>
        <span className="text-xs text-muted-foreground">{data.length} total</span>
      </CardHeader>
      <CardContent className="px-0">
        <div className="max-h-[420px] overflow-y-auto px-4">
          <Table>
            <TableHeader className="sticky top-0 z-10 bg-card">
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Segment</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead className="text-right">Retention</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                    No predictions yet.
                  </TableCell>
                </TableRow>
              ) : (
                data.map((row) => (
                  <TableRow key={row.id} className="text-sm">
                    <TableCell className="font-mono text-muted-foreground">#{row.id}</TableCell>
                    <TableCell className="font-medium">{row.segment_name}</TableCell>
                    <TableCell className="text-muted-foreground">{row.predicted_reason}</TableCell>
                    <TableCell>
                      <PriorityBadge priority={row.priority} />
                    </TableCell>
                    <TableCell className="text-right font-medium tabular-nums">
                      {row.retention_score}%
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
