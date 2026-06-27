export interface Prediction {

  id: number;

  region: string;

  player_type: string;

  segment_name: string;

  predicted_reason: string;

  recommendation: string;

  priority: string;

  churn_probability: number;

  retention_score: number;
}