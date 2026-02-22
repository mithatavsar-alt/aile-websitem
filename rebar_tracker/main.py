"""Command-line entrypoint for Izmir rebar daily data collection."""

from __future__ import annotations

import argparse
import os
from datetime import datetime

from .logging_utils import setup_logger
from .pipeline import run_daily_collection


def parse_args() -> argparse.Namespace:
    """Parse CLI arguments.

    Returns:
        Parsed argument namespace.
    """
    parser = argparse.ArgumentParser(description="Fetch Izmir rebar prices and USD/TRY.")
    parser.add_argument("--date", default=datetime.today().strftime("%Y-%m-%d"), help="Date in YYYY-MM-DD")
    parser.add_argument("--output", default="izmir_rebar_daily.csv", help="Output CSV file path")
    parser.add_argument(
        "--evds-api-key",
        default=os.getenv("EVDS_API_KEY", ""),
        help="TCMB EVDS API key (or set EVDS_API_KEY env var)",
    )
    return parser.parse_args()


def main() -> None:
    """Execute the CLI workflow."""
    args = parse_args()
    logger = setup_logger(error_log_file="logs/error.log")

    if not args.evds_api_key:
        raise SystemExit("EVDS API key is required. Use --evds-api-key or EVDS_API_KEY env var.")

    target_date = datetime.strptime(args.date, "%Y-%m-%d").date()
    run_daily_collection(
        target_date=target_date,
        api_key=args.evds_api_key,
        output_csv=args.output,
        logger=logger,
    )


if __name__ == "__main__":
    main()
