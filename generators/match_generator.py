from __future__ import annotations

import pandas as pd
import numpy as np

from config import (
    ARCHETYPE_CONFIG,
    rng
)


class MatchGenerator:

    MAPS = [
        "Citadel",
        "Neon District",
        "Outlands",
        "Frozen Core",
        "Sky Ruins",
        "Volcanic Rift"
    ]

    GAME_MODES = [
        "Ranked",
        "Normal",
        "Arena"
    ]

    def __init__(
        self,
        players_df,
        sessions_df
    ):

        self.players_df = players_df

        self.sessions_df = sessions_df

        self.match_counter = 1

        self.records = []

    # -------------------------
    # MODE SELECTION
    # -------------------------

    def choose_mode(
        self,
        player_type
    ):

        probabilities = {

            "Casual":
                [0.10, 0.70, 0.20],

            "Competitive":
                [0.75, 0.15, 0.10],

            "Social":
                [0.20, 0.50, 0.30],

            "Hardcore":
                [0.60, 0.25, 0.15],

            "Returning":
                [0.20, 0.60, 0.20]
        }

        return rng.choice(
            self.GAME_MODES,
            p=probabilities[player_type]
        )

    # -------------------------
    # MAP SELECTION
    # -------------------------

    def choose_map(self):

        return rng.choice(
            self.MAPS
        )

    # -------------------------
    # OPPONENT SKILL
    # -------------------------

    def opponent_skill(
        self,
        player_skill,
        churn_reason
    ):

        spread = 100

        if churn_reason == "MATCHMAKING":
            spread = 350

        return int(
            max(
                500,
                rng.normal(
                    player_skill,
                    spread
                )
            )
        )

    # -------------------------
    # WIN PROBABILITY
    # -------------------------

    def win_probability(
        self,
        player_skill,
        opponent_skill
    ):

        diff = (
            player_skill -
            opponent_skill
        )

        prob = (
            0.50 +
            diff / 2000
        )

        return np.clip(
            prob,
            0.20,
            0.80
        )

    # -------------------------
    # KDA GENERATION
    # -------------------------

    def generate_stats(
        self,
        player_type,
        won
    ):

        base = {

            "Casual":
                (6, 6, 4),

            "Competitive":
                (10, 6, 7),

            "Social":
                (7, 7, 9),

            "Hardcore":
                (12, 6, 8),

            "Returning":
                (5, 8, 4)
        }

        kills_mean, deaths_mean, assists_mean = (
            base[player_type]
        )

        if won:
            kills_mean += 3
            deaths_mean -= 1

        kills = max(
            0,
            round(
                rng.normal(
                    kills_mean,
                    2
                )
            )
        )

        deaths = max(
            0,
            round(
                rng.normal(
                    deaths_mean,
                    2
                )
            )
        )

        assists = max(
            0,
            round(
                rng.normal(
                    assists_mean,
                    3
                )
            )
        )

        return (
            kills,
            deaths,
            assists
        )
        # -------------------------
    # GENERATE MATCHES
    # -------------------------

    def generate(self):

        print(
            "Generating matches..."
        )

        player_lookup = (
            self.players_df
            .set_index("player_id")
            .to_dict("index")
        )

        for idx, session in (
            self.sessions_df.iterrows()
        ):

            player_id = session[
                "player_id"
            ]

            player = player_lookup[
                player_id
            ]

            matches_to_generate = (
                session[
                    "matches_in_session"
                ]
            )

            match_date = pd.to_datetime(
                session[
                    "login_time"
                ]
            )

            for _ in range(
                matches_to_generate
            ):

                mode = self.choose_mode(
                    player[
                        "player_type"
                    ]
                )

                map_name = (
                    self.choose_map()
                )

                opponent_skill = (
                    self.opponent_skill(
                        player[
                            "skill_rating"
                        ],
                        player[
                            "_hidden_churn_reason"
                        ]
                    )
                )

                win_prob = (
                    self.win_probability(
                        player[
                            "skill_rating"
                        ],
                        opponent_skill
                    )
                )

                won = (
                    rng.random()
                    < win_prob
                )

                result = (
                    "Win"
                    if won
                    else "Loss"
                )

                kills, deaths, assists = (
                    self.generate_stats(
                        player[
                            "player_type"
                        ],
                        won
                    )
                )

                self.records.append(
                    {
                        "match_id":
                            self.match_counter,

                        "player_id":
                            player_id,

                        "match_date":
                            match_date,

                        "result":
                            result,

                        "kills":
                            kills,

                        "deaths":
                            deaths,

                        "assists":
                            assists,

                        "map_name":
                            map_name,

                        "game_mode":
                            mode,

                        "opponent_skill_rating":
                            opponent_skill
                    }
                )

                self.match_counter += 1

            if (
                (idx + 1) % 1000
                == 0
            ):
                print(
                    f"Processed "
                    f"{idx + 1:,} sessions"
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
            f"Saved matches -> "
            f"{output_path}"
        )

        return df