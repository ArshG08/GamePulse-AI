"""
Player Generator

Creates:
players.csv

Generates:
- demographics
- archetypes
- device tiers
- skill ratings
- hidden churn metadata
"""

from __future__ import annotations

import pandas as pd
import numpy as np

from datetime import datetime, timedelta

from config import (
    NUM_PLAYERS,
    PLAYER_TYPES,
    REGIONS,
    AGE_GROUPS,
    DEVICE_TIERS,
    ARCHETYPE_CONFIG,
    SKILL_MEAN,
    SKILL_STD,
    MIN_SKILL,
    MAX_SKILL,
    rng
)


class PlayerGenerator:
    """
    Generates player population.
    """

    def __init__(self):

        self.players = []

    # --------------------------------------------------
    # RANDOM SELECTION HELPERS
    # --------------------------------------------------

    @staticmethod
    def weighted_choice(options: dict):

        keys = list(options.keys())
        probs = list(options.values())

        return rng.choice(keys, p=probs)

    # --------------------------------------------------
    # JOIN DATE
    # --------------------------------------------------

    def generate_join_date(self):

        start = datetime(2024, 1, 1)
        end = datetime(2025, 12, 31)

        days = (end - start).days

        return start + timedelta(
            days=int(rng.integers(0, days))
        )

    # --------------------------------------------------
    # SKILL
    # --------------------------------------------------

    def generate_skill_rating(self, player_type):

        base = rng.normal(
            SKILL_MEAN,
            SKILL_STD
        )

        adjustments = {
            "Casual": -150,
            "Competitive": 150,
            "Social": -50,
            "Hardcore": 250,
            "Returning": -100
        }

        skill = base + adjustments[player_type]

        skill = np.clip(
            skill,
            MIN_SKILL,
            MAX_SKILL
        )

        return round(skill)

    # --------------------------------------------------
    # HIDDEN CHURN GROUND TRUTH
    # --------------------------------------------------

    def assign_hidden_churn_risk(self):

        reasons = [
            "MATCHMAKING",
            "CONTENT_FATIGUE",
            "PERFORMANCE",
            "SOCIAL_ISOLATION",
            "PROGRESSION_STAGNATION"
        ]

        probs = [
            0.25,
            0.20,
            0.20,
            0.15,
            0.20
        ]

        return rng.choice(
            reasons,
            p=probs
        )

    # --------------------------------------------------
    # SINGLE PLAYER
    # --------------------------------------------------

    def generate_player(self, player_id):

        player_type = self.weighted_choice(
            PLAYER_TYPES
        )

        region = self.weighted_choice(
            REGIONS
        )

        age_group = self.weighted_choice(
            AGE_GROUPS
        )

        device_tier = self.weighted_choice(
            DEVICE_TIERS
        )

        join_date = self.generate_join_date()

        skill_rating = self.generate_skill_rating(
            player_type
        )

        hidden_churn_reason = (
            self.assign_hidden_churn_risk()
        )

        player = {
    "player_id": player_id,
    "join_date": join_date.date(),
    "region": region,
    "age_group": age_group,
    "device_tier": device_tier,
    "player_type": player_type,
    "skill_rating": skill_rating,

    # NEW COLUMN
    "churn_reason":
        hidden_churn_reason,

    # Internal fields
    "_hidden_churn_reason":
        hidden_churn_reason,

    "_base_churn":
        ARCHETYPE_CONFIG[player_type]["base_churn"]
}

        return player

    # --------------------------------------------------
    # BULK GENERATION
    # --------------------------------------------------

    def generate_players(self):

        for player_id in range(
            1,
            NUM_PLAYERS + 1
        ):

            self.players.append(
                self.generate_player(
                    player_id
                )
            )

            if player_id % 1000 == 0:
                print(
                    f"Generated {player_id:,} players..."
                )

        return pd.DataFrame(
            self.players
        )

    # --------------------------------------------------
    # EXPORT
    # --------------------------------------------------

    def export_players(self, output_path):

        df = self.generate_players()

        export_df = df[
    [
        "player_id",
        "join_date",
        "region",
        "age_group",
        "device_tier",
        "player_type",
        "skill_rating",
        "churn_reason"
    ]
]

        export_df.to_csv(
            output_path,
            index=False
        )

        print(
            f"Saved players -> {output_path}"
        )

        return df