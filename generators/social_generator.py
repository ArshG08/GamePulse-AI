"""
Social Telemetry Generator

Creates:
social.csv

Generates:
- friends_online
- party_matches
- guild_activity_score

Social players have:
- more friends
- more party matches
- higher guild activity

Players with SOCIAL_ISOLATION churn
experience declining social engagement.
"""

from __future__ import annotations

import pandas as pd
import numpy as np

from datetime import timedelta

from config import (
    SIMULATION_DAYS,
    rng
)


class SocialGenerator:

    def __init__(self, players_df):

        self.players_df = players_df
        self.records = []

    # ----------------------------------
    # BASE SOCIAL PROFILE
    # ----------------------------------

    def get_social_profile(self, player_type):

        profiles = {

            "Casual": {
                "friends": 5,
                "party": 1,
                "guild": 25
            },

            "Competitive": {
                "friends": 12,
                "party": 3,
                "guild": 50
            },

            "Social": {
                "friends": 30,
                "party": 6,
                "guild": 90
            },

            "Hardcore": {
                "friends": 18,
                "party": 4,
                "guild": 70
            },

            "Returning": {
                "friends": 8,
                "party": 2,
                "guild": 35
            }
        }

        return profiles[player_type]

    # ----------------------------------
    # DAILY SOCIAL METRICS
    # ----------------------------------

    def generate_daily_metrics(
        self,
        player,
        current_day
    ):

        profile = self.get_social_profile(
            player["player_type"]
        )

        friends = profile["friends"]
        party = profile["party"]
        guild = profile["guild"]

        churn_reason = player[
            "_hidden_churn_reason"
        ]

        # SOCIAL DECLINE

        if churn_reason == "SOCIAL_ISOLATION":

            progress = (
                current_day /
                SIMULATION_DAYS
            )

            friends *= (1 - progress * 0.70)

            party *= (1 - progress * 0.80)

            guild *= (1 - progress * 0.75)

        friends_online = max(
            0,
            round(
                np.random.normal(
                    friends,
                    2
                )
            )
        )

        party_matches = max(
            0,
            round(
                np.random.normal(
                    party,
                    1
                )
            )
        )

        guild_activity = max(
            0,
            round(
                np.random.normal(
                    guild,
                    10
                )
            )
        )

        return {
            "friends_online":
                friends_online,

            "party_matches":
                party_matches,

            "guild_activity_score":
                guild_activity
        }

    # ----------------------------------
    # GENERATE
    # ----------------------------------

    def generate(self):

        print(
            "Generating social telemetry..."
        )

        for idx, player in (
            self.players_df.iterrows()
        ):

            join_date = pd.to_datetime(
                player["join_date"]
            )

            for day in range(
                SIMULATION_DAYS
            ):

                current_date = (
                    join_date +
                    timedelta(days=day)
                )

                metrics = (
                    self.generate_daily_metrics(
                        player,
                        day
                    )
                )

                self.records.append(
                    {
                        "player_id":
                            player["player_id"],

                        "date":
                            current_date.date(),

                        **metrics
                    }
                )

            if (
                (idx + 1) % 1000 == 0
            ):
                print(
                    f"Processed "
                    f"{idx + 1:,} players"
                )

        return pd.DataFrame(
            self.records
        )

    # ----------------------------------
    # EXPORT
    # ----------------------------------

    def export(
        self,
        output_path
    ):

        df = self.generate()

        df.to_csv(
            output_path,
            index=False
        )

        print(
            f"Saved social -> "
            f"{output_path}"
        )

        return df