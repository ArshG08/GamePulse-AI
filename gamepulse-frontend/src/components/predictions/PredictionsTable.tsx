import {
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import ProbabilityBar from "@/components/predictions/ProbabilityBar";
import ToneBadge, { toneForPriority, toneForChurn } from "@/components/shared/ToneBadge";

import type { Prediction } from "@/types/prediction";
import type { SortConfig, SortField } from "@/types/predictions-ui";
import { PAGE_SIZE, PRIORITY_WEIGHT } from "@/types/predictions-ui";

interface PredictionsTableProps {
  predictions: Prediction[];
  sort: SortConfig;
  onSort: (field: SortField) => void;
  selectedId: number | null;
  onSelect: (prediction: Prediction) => void;
  currentPage: number;
  onPageChange: (page: number) => void;
}

function RetentionIndicator({ score }: { score: number }) {
  const tone = score >= 70 ? "text-emerald-400" : score >= 45 ? "text-amber-400" : "text-rose-400";
  return (
    <span className={cn("font-medium tabular-nums", tone)}>{score}</span>
  );
}

function SortableHead({
  label,
  field,
  currentSort,
  onSort,
  className,
}: {
  label: string;
  field: SortField;
  currentSort: SortConfig;
  onSort: (f: SortField) => void;
  className?: string;
}) {
  const isActive = currentSort.field === field;
  return (
    <TableHead className={cn("whitespace-nowrap", className)}>
      <button
        onClick={() => onSort(field)}
        className={cn(
          "inline-flex items-center gap-1 text-xs font-medium transition-colors",
          isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
        )}
      >
        {label}
        <ArrowUpDown
          className={cn(
            "size-3 transition-opacity",
            isActive ? "opacity-100" : "opacity-40"
          )}
        />
      </button>
    </TableHead>
  );
}

export default function PredictionsTable({
  predictions,
  sort,
  onSort,
  selectedId,
  onSelect,
  currentPage,
  onPageChange,
}: PredictionsTableProps) {
  // Sort
  const sorted = [...predictions].sort((a, b) => {
    const dir = sort.direction === "asc" ? 1 : -1;
    if (sort.field === "priority") {
      return ((PRIORITY_WEIGHT[b.priority] ?? 0) - (PRIORITY_WEIGHT[a.priority] ?? 0)) * dir;
    }
    return (a[sort.field] - b[sort.field]) * dir;
  });

  // Paginate
  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages - 1);
  const pageRows = sorted.slice(safePage * PAGE_SIZE, safePage * PAGE_SIZE + PAGE_SIZE);
  const startIndex = safePage * PAGE_SIZE + 1;
  const endIndex = Math.min(startIndex + PAGE_SIZE - 1, sorted.length);

  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-card/60 backdrop-blur-xl">
      {/* Scrollable table wrapper — sticky header via position:sticky inside overflow-auto */}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-white/10 bg-muted/30 hover:bg-muted/30">
              <SortableHead label="ID"        field="id"                currentSort={sort} onSort={onSort} className="pl-4" />
              <TableHead className="text-xs font-medium text-muted-foreground">Region</TableHead>
              <TableHead className="text-xs font-medium text-muted-foreground">Player Type</TableHead>
              <TableHead className="text-xs font-medium text-muted-foreground">Segment</TableHead>
              <TableHead className="text-xs font-medium text-muted-foreground">Root Cause</TableHead>
              <SortableHead label="Priority"  field="priority"          currentSort={sort} onSort={onSort} />
              <SortableHead label="Churn Risk" field="churn_probability" currentSort={sort} onSort={onSort} />
              <SortableHead label="Retention" field="retention_score"   currentSort={sort} onSort={onSort} />
              <TableHead className="pr-4 text-right text-xs font-medium text-muted-foreground">Detail</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pageRows.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={9}
                  className="h-32 text-center text-sm text-muted-foreground"
                >
                  No players match the current filters.
                </TableCell>
              </TableRow>
            ) : (
              pageRows.map((p) => (
                <TableRow
                  key={p.id}
                  onClick={() => onSelect(p)}
                  className={cn(
                    "cursor-pointer border-white/5 text-sm transition-colors",
                    selectedId === p.id
                      ? "bg-primary/10 hover:bg-primary/15"
                      : "hover:bg-white/[0.04]"
                  )}
                >
                  <TableCell className="pl-4 font-mono text-muted-foreground">
                    #{p.id}
                  </TableCell>
                  <TableCell>{p.region}</TableCell>
                  <TableCell className="text-muted-foreground">{p.player_type}</TableCell>
                  <TableCell className="max-w-[140px] truncate font-medium" title={p.segment_name}>
                    {p.segment_name}
                  </TableCell>
                  <TableCell className="max-w-[160px] truncate text-muted-foreground" title={p.predicted_reason}>
                    {p.predicted_reason}
                  </TableCell>
                  <TableCell>
                    <ToneBadge label={p.priority} tone={toneForPriority(p.priority)} />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1.5">
                      <ToneBadge
                        label={
                          p.churn_probability >= 0.7
                            ? "HIGH"
                            : p.churn_probability >= 0.4
                            ? "MED"
                            : "LOW"
                        }
                        tone={toneForChurn(p.churn_probability)}
                        className="w-12 justify-center text-[10px]"
                      />
                      <ProbabilityBar value={p.churn_probability} />
                    </div>
                  </TableCell>
                  <TableCell>
                    <RetentionIndicator score={p.retention_score} />
                  </TableCell>
                  <TableCell className="pr-4 text-right">
                    <button
                      className="inline-flex items-center justify-center rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground"
                      aria-label={`View player #${p.id} details`}
                    >
                      <ExternalLink className="size-3.5" />
                    </button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination footer */}
      <div className="flex items-center justify-between border-t border-white/10 px-4 py-3">
        <p className="text-xs text-muted-foreground">
          {sorted.length === 0
            ? "No results"
            : `Showing ${startIndex}–${endIndex} of ${sorted.length} players`}
        </p>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="size-7"
            disabled={safePage === 0}
            onClick={() => onPageChange(safePage - 1)}
            aria-label="Previous page"
          >
            <ChevronLeft className="size-4" />
          </Button>
          <span className="min-w-[60px] text-center text-xs text-muted-foreground">
            {safePage + 1} / {totalPages}
          </span>
          <Button
            variant="ghost"
            size="icon"
            className="size-7"
            disabled={safePage >= totalPages - 1}
            onClick={() => onPageChange(safePage + 1)}
            aria-label="Next page"
          >
            <ChevronRight className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
