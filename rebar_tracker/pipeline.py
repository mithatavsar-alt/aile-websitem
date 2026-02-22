"""Pipeline orchestration for fetching and persisting market data."""

from __future__ import annotations

from datetime import date
import logging

from .fetchers import fetch_izmir_rebar_prices, fetch_usd_try_from_evds
from .storage import upsert_daily_record


def run_daily_collection(target_date: date, api_key: str, output_csv: str, logger: logging.Logger) -> dict:
    """Run the complete daily collection job.

    Args:
        target_date: Date to collect data for.
        api_key: EVDS API key.
        output_csv: CSV output path.
        logger: Application logger.

    Returns:
        Record dictionary that has been persisted.

    Raises:
        Exception: Propagates critical errors after logging.
    """
    try:
        rebar = fetch_izmir_rebar_prices()
        usd_try = fetch_usd_try_from_evds(target_date, api_key=api_key)

        record = {
            "date": target_date.isoformat(),
            "rebar_8_10": rebar.price_8_10,
            "rebar_12_32": rebar.price_12_32,
            "usd_try": usd_try,
            "rebar_source": rebar.source,
        }
        upsert_daily_record(output_csv, record)
        logger.info("Daily record saved for %s", target_date.isoformat())
        return record
    except Exception as exc:
        logger.error("Daily collection failed: %s", exc, exc_info=True)
        raise
