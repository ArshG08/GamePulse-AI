"""
Global configuration for Arena Nexus Telemetry Simulator
"""

from pathlib import Path
import numpy as np

# --------------------------------------------------
# REPRODUCIBILITY
# --------------------------------------------------

RANDOM_SEED = 42
rng = np.random.default_rng(RANDOM_SEED)

# --------------------------------------------------
# DATA OUTPUT
# --------------------------------------------------

BASE_DIR = Path(__file__).parent
DATA_DIR = BASE_DIR / "data"

DATA_DIR.mkdir(exist_ok=True)

# --------------------------------------------------
# SIMULATION PARAMETERS
# --------------------------------------------------

NUM_PLAYERS = 10000
SIMULATION_DAYS = 90

# Simulation End Date
END_DATE = "2025-12-31"

# --------------------------------------------------
# PLAYER ARCHETYPES
# --------------------------------------------------

PLAYER_TYPES = {
    "Casual": 0.35,
    "Competitive": 0.20,
    "Social": 0.20,
    "Hardcore": 0.15,
    "Returning": 0.10
}

# --------------------------------------------------
# REGIONS
# --------------------------------------------------

REGIONS = {
    "NA": 0.30,
    "EU": 0.25,
    "APAC": 0.25,
    "LATAM": 0.10,
    "MEA": 0.10
}

# --------------------------------------------------
# AGE GROUPS
# --------------------------------------------------

AGE_GROUPS = {
    "13-17": 0.15,
    "18-24": 0.35,
    "25-34": 0.30,
    "35-44": 0.15,
    "45+": 0.05
}

# --------------------------------------------------
# DEVICE TIERS
# --------------------------------------------------

DEVICE_TIERS = {
    "Low": 0.25,
    "Mid": 0.50,
    "High": 0.25
}

# --------------------------------------------------
# INITIAL SKILL DISTRIBUTION
# --------------------------------------------------

SKILL_MEAN = 1500
SKILL_STD = 250

MIN_SKILL = 500
MAX_SKILL = 3000

# --------------------------------------------------
# PLAYER TYPE BEHAVIOR
# --------------------------------------------------

ARCHETYPE_CONFIG = {

    "Casual": {
        "avg_sessions_per_week": 3,
        "avg_session_duration": 45,
        "avg_matches_per_session": 3,
        "social_activity": 0.30,
        "skill_growth": 0.25,
        "base_churn": 0.08
    },

    "Competitive": {
        "avg_sessions_per_week": 6,
        "avg_session_duration": 120,
        "avg_matches_per_session": 8,
        "social_activity": 0.40,
        "skill_growth": 1.10,
        "base_churn": 0.03
    },

    "Social": {
        "avg_sessions_per_week": 5,
        "avg_session_duration": 90,
        "avg_matches_per_session": 5,
        "social_activity": 0.90,
        "skill_growth": 0.50,
        "base_churn": 0.04
    },

    "Hardcore": {
        "avg_sessions_per_week": 10,
        "avg_session_duration": 180,
        "avg_matches_per_session": 12,
        "social_activity": 0.60,
        "skill_growth": 1.40,
        "base_churn": 0.02
    },

    "Returning": {
        "avg_sessions_per_week": 2,
        "avg_session_duration": 60,
        "avg_matches_per_session": 4,
        "social_activity": 0.35,
        "skill_growth": 0.35,
        "base_churn": 0.10
    }
}