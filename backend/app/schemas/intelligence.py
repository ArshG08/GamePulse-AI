from pydantic import BaseModel


class IntelligenceRequest(
    BaseModel
):

    region: str

    age_group: str

    device_tier: str

    player_type: str

    skill_rating: float

    avg_session_duration: float

    avg_matches_per_session: float

    total_sessions: float

    avg_kills: float

    avg_deaths: float

    avg_assists: float

    win_rate: float

    avg_fps: float

    avg_ping: float

    avg_crashes: float

    avg_friends_online: float

    avg_party_matches: float

    avg_guild_activity: float

    account_age_days: float