"""
Patch Generator

Creates:
patches.csv

Simulates:
- Major patches
- Balance patches
- Content updates
- Emergency hotfixes

These patches will later influence:
- Match quality
- Retention
- Churn
- Meta shifts
"""

from __future__ import annotations

import pandas as pd

from datetime import datetime, timedelta

from config import (
    SIMULATION_DAYS
)


class PatchGenerator:

    def __init__(self):

        self.records = []

    # -----------------------------
    # PATCH TYPES
    # -----------------------------

    def get_patch_type(self, patch_number):

        if patch_number % 6 == 0:
            return (
                "Expansion",
                "High"
            )

        if patch_number % 3 == 0:
            return (
                "Content Update",
                "Medium"
            )

        return (
            "Balance Patch",
            "Low"
        )

    # -----------------------------
    # GENERATE
    # -----------------------------

    def generate(self):

        start_date = datetime(
            2025,
            1,
            1
        )

        patch_number = 1

        current_date = start_date

        while (
            current_date <
            start_date +
            timedelta(
                days=SIMULATION_DAYS
            )
        ):

            patch_type, impact = (
                self.get_patch_type(
                    patch_number
                )
            )

            self.records.append(
                {
                    "patch_id":
                        f"P{patch_number:03d}",

                    "patch_date":
                        current_date.date(),

                    "patch_type":
                        patch_type,

                    "impact_level":
                        impact
                }
            )

            current_date += timedelta(
                days=14
            )

            patch_number += 1

        return pd.DataFrame(
            self.records
        )

    # -----------------------------
    # EXPORT
    # -----------------------------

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
            f"Saved patches -> "
            f"{output_path}"
        )

        return df