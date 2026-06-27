from __future__ import annotations

import pandas as pd
import numpy as np

from datetime import (
    datetime,
    timedelta
)

from config import (
    SIMULATION_DAYS,
    ARCHETYPE_CONFIG,
    rng
)


class SessionGenerator:

    def __init__(self, players_df):

        self.players_df = players_df

        self.records = []

        self.session_counter = 1

    # -------------------------
    # PLAY PROBABILITY
    # -------------------------

    def play_probability(
        self,
        player_type,
        weekday
    ):

        sessions_week = (
            ARCHETYPE_CONFIG[
                player_type
            ]["avg_sessions_per_week"]
        )

        prob = sessions_week / 7

        # Weekend boost

        if weekday >= 5:
            prob *= 1.35

        return min(prob, 0.95)

    # -------------------------
    # DURATION
    # -------------------------

    def session_duration(
        self,
        player_type
    ):

        mean = (
            ARCHETYPE_CONFIG[
                player_type
            ]["avg_session_duration"]
        )

        duration = np.random.normal(
            mean,
            mean * 0.20
        )

        return max(
            10,
            round(duration)
        )

    # -------------------------
    # LOGIN HOUR
    # -------------------------

    def login_hour(
        self,
        region
    ):

        region_peak = {
            "NA": 20,
            "EU": 19,
            "APAC": 21,
            "LATAM": 20,
            "MEA": 19
        }

        return int(
            np.random.normal(
                region_peak[region],
                2
            )
        )

    # -------------------------
    # RETURNING PLAYER LOGIC
    # -------------------------

    def is_returning_gap(
        self,
        player_type,
        day
    ):

        if player_type != "Returning":
            return False

        return (
            60 <= day <= 120
        )

    # -------------------------
    # CHURN REDUCTION
    # -------------------------

    def churn_modifier(
        self,
        player,
        day
    ):

        reason = player[
            "_hidden_churn_reason"
        ]

        progress = (
            day /
            SIMULATION_DAYS
        )

        if reason == "MATCHMAKING":
            return max(
                0.4,
                1 - progress * 0.5
            )

        if reason == "CONTENT_FATIGUE":
            return max(
                0.35,
                1 - progress * 0.6
            )

        if reason == "PERFORMANCE":
            return max(
                0.5,
                1 - progress * 0.4
            )

        if reason == "SOCIAL_ISOLATION":
            return max(
                0.4,
                1 - progress * 0.5
            )

        if reason == "PROGRESSION_STAGNATION":
            return max(
                0.45,
                1 - progress * 0.45
            )

        return 1

    # -------------------------
    # GENERATE
    # -------------------------

    def generate(self):

        print(
            "Generating sessions..."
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

                if self.is_returning_gap(
                    player["player_type"],
                    day
                ):
                    continue

                current_date = (
                    join_date +
                    timedelta(days=day)
                )

                probability = (
                    self.play_probability(
                        player["player_type"],
                        current_date.weekday()
                    )
                )

                probability *= (
                    self.churn_modifier(
                        player,
                        day
                    )
                )

                if rng.random() > probability:
                    continue

                login_hour = (
                    self.login_hour(
                        player["region"]
                    )
                )

                login_time = (
                    datetime.combine(
                        current_date.date(),
                        datetime.min.time()
                    )
                    +
                    timedelta(
                        hours=max(
                            0,
                            min(
                                23,
                                login_hour
                            )
                        )
                    )
                )

                duration = (
                    self.session_duration(
                        player["player_type"]
                    )
                )

                logout_time = (
                    login_time +
                    timedelta(
                        minutes=duration
                    )
                )
                matches_played = max(
                    1,
                    round(
                        np.random.normal(
                            ARCHETYPE_CONFIG[
                                player["player_type"]
                            ]["avg_matches_per_session"],
                            1
                        )
                    )
                )

                self.records.append(
                    {
                        "session_id":
                            self.session_counter,

                        "player_id":
                            player["player_id"],

                        "login_time":
                            login_time,

                        "logout_time":
                            logout_time,

                        "session_duration_minutes":
                            duration,
                        "matches_in_session":
                            matches_played
                    }
                )

                self.session_counter += 1

            if (idx + 1) % 1000 == 0:
                print(
                    f"Processed {idx + 1:,} players"
                )

        return pd.DataFrame(
            self.records
        )

    # -------------------------
    # EXPORT
    # -------------------------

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
            f"Saved sessions -> "
            f"{output_path}"
        )

        return df