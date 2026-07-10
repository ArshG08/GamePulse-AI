import { Search, SlidersHorizontal, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { PredictionFiltersState } from "@/types/predictions-ui";

interface PredictionFiltersProps {
  filters: PredictionFiltersState;
  onChange: (filters: PredictionFiltersState) => void;
  regions: string[];
  playerTypes: string[];
  priorities: string[];
  churnReasons: string[];
}

const ALL_VALUE = "__ALL__";

export default function PredictionFilters({
  filters,
  onChange,
  regions,
  playerTypes,
  priorities,
  churnReasons,
}: PredictionFiltersProps) {
  const set = (key: keyof PredictionFiltersState) => (value: string) =>
    onChange({ ...filters, [key]: value === ALL_VALUE ? "" : value });

  const hasActiveFilters =
    filters.search !== "" ||
    filters.region !== "" ||
    filters.playerType !== "" ||
    filters.priority !== "" ||
    filters.churnReason !== "";

  const clearAll = () =>
    onChange({ search: "", region: "", playerType: "", priority: "", churnReason: "" });

  return (
    <div className="rounded-xl border border-white/10 bg-card/60 p-4 backdrop-blur-xl">
      <div className="mb-3 flex items-center gap-2 text-xs font-medium text-muted-foreground">
        <SlidersHorizontal className="size-3.5" />
        Filters
        {hasActiveFilters && (
          <button
            onClick={clearAll}
            className="ml-auto inline-flex items-center gap-1 rounded-full bg-rose-500/10 px-2 py-0.5 text-rose-400 ring-1 ring-rose-500/20 transition-colors hover:bg-rose-500/20"
          >
            <X className="size-3" />
            Clear all
          </button>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {/* Search */}
        <div className="relative min-w-0 flex-1 sm:min-w-[220px]">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by ID, segment, region…"
            value={filters.search}
            onChange={(e) => onChange({ ...filters, search: e.target.value })}
            className="h-9 bg-input/50 pl-9 text-sm placeholder:text-muted-foreground"
          />
        </div>

        {/* Priority */}
        <Select
          value={filters.priority || ALL_VALUE}
          onValueChange={set("priority")}
        >
          <SelectTrigger className="h-9 w-full bg-input/50 text-sm sm:w-36">
            <SelectValue placeholder="Priority" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL_VALUE}>All priorities</SelectItem>
            {priorities.map((p) => (
              <SelectItem key={p} value={p}>{p}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Region */}
        <Select
          value={filters.region || ALL_VALUE}
          onValueChange={set("region")}
        >
          <SelectTrigger className="h-9 w-full bg-input/50 text-sm sm:w-32">
            <SelectValue placeholder="Region" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL_VALUE}>All regions</SelectItem>
            {regions.map((r) => (
              <SelectItem key={r} value={r}>{r}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Player Type */}
        <Select
          value={filters.playerType || ALL_VALUE}
          onValueChange={set("playerType")}
        >
          <SelectTrigger className="h-9 w-full bg-input/50 text-sm sm:w-40">
            <SelectValue placeholder="Player type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL_VALUE}>All player types</SelectItem>
            {playerTypes.map((t) => (
              <SelectItem key={t} value={t}>{t}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Churn Reason */}
        <Select
          value={filters.churnReason || ALL_VALUE}
          onValueChange={set("churnReason")}
        >
          <SelectTrigger className="h-9 w-full bg-input/50 text-sm sm:w-52">
            <SelectValue placeholder="Churn reason" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL_VALUE}>All churn reasons</SelectItem>
            {churnReasons.map((r) => (
              <SelectItem key={r} value={r}>{r}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Visible count of active filter chips */}
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAll}
            className="h-9 gap-1.5 text-muted-foreground hover:text-foreground sm:hidden"
          >
            <X className="size-3.5" />
            Clear
          </Button>
        )}
      </div>
    </div>
  );
}
