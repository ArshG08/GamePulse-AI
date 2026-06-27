"""
Device Telemetry Generator

Creates:
devices.csv

Generates:
- FPS
- Ping
- Crash Counts
- Loading Times

Uses:
- Region
- Device Tier
- Hidden Churn Reason

Realistic Behaviors:
- Low-end devices have lower FPS
- High-end devices have higher FPS
- APAC generally lower ping
- LATAM / MEA slightly higher ping
- Performance degradation over time
- Players with PERFORMANCE churn reason
  slowly experience worsening hardware metrics
"""

from __future__ import annotations

import pandas as pd
import numpy as np

from datetime import timedelta

from config import (
    SIMULATION_DAYS,
    rng
)


class DeviceGenerator:

    def __init__(self, players_df):

        self.players_df = players_df

        self.records = []

    # -------------------------------------
    # BASE FPS
    # -------------------------------------

    def get_base_fps(self, device_tier):

        mapping = {
            "Low": 45,
            "Mid": 80,
            "High": 140
        }

        return mapping[device_tier]

    # -------------------------------------
    # REGION PING
    # -------------------------------------

    def get_base_ping(self, region):

        mapping = {
            "NA": 55,
            "EU": 45,
            "APAC": 35,
            "LATAM": 85,
            "MEA": 95
        }

        return mapping[region]

    # -------------------------------------
    # DAILY METRICS
    # -------------------------------------

    def generate_daily_metrics(
        self,
        player,
        current_day
    ):

        base_fps = self.get_base_fps(
            player["device_tier"]
        )

        base_ping = self.get_base_ping(
            player["region"]
        )

        churn_reason = player[
            "_hidden_churn_reason"
        ]

        # -----------------------------
        # PERFORMANCE DECAY
        # -----------------------------

        fps_decay = 0

        ping_increase = 0

        crash_multiplier = 1

        if churn_reason == "PERFORMANCE":

            progress = (
                current_day /
                SIMULATION_DAYS
            )

            fps_decay = progress * 25

            ping_increase = progress * 40

            crash_multiplier = 2.5

        # -----------------------------
        # FPS
        # -----------------------------

        fps = np.random.normal(
            base_fps - fps_decay,
            5
        )

        fps = max(10, round(fps))

        # -----------------------------
        # PING
        # -----------------------------

        ping = np.random.normal(
            base_ping + ping_increase,
            10
        )

        ping = max(5, round(ping))

        # -----------------------------
        # CRASHES
        # -----------------------------

        crash_lambda = {
            "Low": 0.08,
            "Mid": 0.03,
            "High": 0.01
        }

        crashes = np.random.poisson(
            crash_lambda[
                player["device_tier"]
            ] * crash_multiplier
        )

        # -----------------------------
        # LOAD TIME
        # -----------------------------

        load_time = {
            "Low": 12,
            "Mid": 7,
            "High": 3
        }[
            player["device_tier"]
        ]

        load_time = np.random.normal(
            load_time,
            1.5
        )

        load_time = round(
            max(1, load_time),
            2
        )

        return {
            "fps": fps,
            "ping": ping,
            "crash_count": crashes,
            "loading_time_seconds":
                load_time
        }

    # -------------------------------------
    # GENERATE DATA
    # -------------------------------------

    def generate(self):

        print(
            "Generating device telemetry..."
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

    # -------------------------------------
    # EXPORT
    # -------------------------------------

    def export(
        self,
        output_path
    ):

        df = self.generate()

        export_cols = [
            "player_id",
            "date",
            "fps",
            "ping",
            "crash_count",
            "loading_time_seconds"
        ]

        df[export_cols].to_csv(
            output_path,
            index=False
        )

        print(
            f"Saved devices -> "
            f"{output_path}"
        )

        return df