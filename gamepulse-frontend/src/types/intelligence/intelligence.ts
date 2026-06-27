export interface IntelligenceRequest {

  region: string;

  age_group: string;

  device_tier: string;

  player_type: string;

  skill_rating: number;

  avg_session_duration: number;

  avg_matches_per_session: number;

  total_sessions: number;

  avg_kills: number;

  avg_deaths: number;

  avg_assists: number;

  win_rate: number;

  avg_fps: number;

  avg_ping: number;

  avg_crashes: number;

  avg_friends_online: number;

  avg_party_matches: number;

  avg_guild_activity: number;
}

export interface IntelligenceResponse {

  churn_prediction: number;

  churn_probability: number;

  predicted_reason: string;

  segment_id: number;

  segment_name: string;

  recommended_action: string;

  priority: string;

  retention_score: number;
}