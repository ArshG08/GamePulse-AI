export interface DashboardData {

  summary: {

    total_predictions: number;

    critical_players: number;

    average_retention: number;
  };

  segments: Record<
    string,
    number
  >;

  reasons: Record<
    string,
    number
  >;

  priorities: Record<
    string,
    number
  >;
}