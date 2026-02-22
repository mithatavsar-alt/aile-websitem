"""Persistence utilities for daily rebar records."""

from __future__ import annotations

from pathlib import Path

import pandas as pd


def upsert_daily_record(csv_path: str, record: dict) -> pd.DataFrame:
    """Insert or update a daily row in a CSV file.

    If the same date already exists, it is replaced with the latest record.

    Args:
        csv_path: Target CSV file path.
        record: Dictionary containing at least ``date`` key.

    Returns:
        Updated dataframe written to disk.
    """
    path = Path(csv_path)
    path.parent.mkdir(parents=True, exist_ok=True)

    new_df = pd.DataFrame([record])
    if path.exists():
        old_df = pd.read_csv(path)
        merged = pd.concat([old_df, new_df], ignore_index=True)
    else:
        merged = new_df

    merged["date"] = pd.to_datetime(merged["date"]).dt.date
    merged = merged.drop_duplicates(subset=["date"], keep="last").sort_values("date")
    merged["date"] = merged["date"].astype(str)
    merged.to_csv(path, index=False)
    return merged
