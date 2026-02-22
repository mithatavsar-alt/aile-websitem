"""Tests for CSV storage behavior."""

from __future__ import annotations

from pathlib import Path

from rebar_tracker.storage import upsert_daily_record


def test_upsert_replaces_duplicate_date(tmp_path: Path) -> None:
    """Ensure duplicate dates are updated rather than appended."""
    csv_path = tmp_path / "izmir_rebar_daily.csv"

    upsert_daily_record(
        str(csv_path),
        {
            "date": "2025-01-10",
            "rebar_8_10": 25.0,
            "rebar_12_32": 24.5,
            "usd_try": 30.1,
            "rebar_source": "static.com.tr",
        },
    )
    result = upsert_daily_record(
        str(csv_path),
        {
            "date": "2025-01-10",
            "rebar_8_10": 25.5,
            "rebar_12_32": 25.0,
            "usd_try": 30.2,
            "rebar_source": "demirfiyatlari.com",
        },
    )

    assert len(result) == 1
    row = result.iloc[0]
    assert row["rebar_8_10"] == 25.5
    assert row["rebar_source"] == "demirfiyatlari.com"
