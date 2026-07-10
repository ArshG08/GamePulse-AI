export type SortField = "id" | "churn_probability" | "retention_score" | "priority";
export type SortDirection = "asc" | "desc";

export interface PredictionFiltersState {
  search: string;
  region: string;
  playerType: string;
  priority: string;
  churnReason: string;
}

export interface SortConfig {
  field: SortField;
  direction: SortDirection;
}

export const PRIORITY_WEIGHT: Record<string, number> = {
  CRITICAL: 4,
  HIGH: 3,
  MEDIUM: 2,
  LOW: 1,
};

export const DEFAULT_FILTERS: PredictionFiltersState = {
  search: "",
  region: "",
  playerType: "",
  priority: "",
  churnReason: "",
};

export const DEFAULT_SORT: SortConfig = {
  field: "churn_probability",
  direction: "desc",
};

export const PAGE_SIZE = 10;
