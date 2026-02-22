"""Logging helpers for the rebar tracker application."""

from __future__ import annotations

import logging
from pathlib import Path


def setup_logger(log_name: str = "rebar_tracker", error_log_file: str = "errors.log") -> logging.Logger:
    """Configure and return an application logger.

    The logger writes INFO+ messages to console and ERROR+ messages to a file.

    Args:
        log_name: Name of the logger instance.
        error_log_file: Path to the error log file.

    Returns:
        A configured ``logging.Logger`` instance.
    """
    logger = logging.getLogger(log_name)
    if logger.handlers:
        return logger

    logger.setLevel(logging.INFO)

    console_handler = logging.StreamHandler()
    console_handler.setLevel(logging.INFO)
    console_format = logging.Formatter("%(asctime)s | %(levelname)s | %(message)s")
    console_handler.setFormatter(console_format)

    error_path = Path(error_log_file)
    error_path.parent.mkdir(parents=True, exist_ok=True)
    error_handler = logging.FileHandler(error_path, encoding="utf-8")
    error_handler.setLevel(logging.ERROR)
    error_format = logging.Formatter("%(asctime)s | %(levelname)s | %(name)s | %(message)s")
    error_handler.setFormatter(error_format)

    logger.addHandler(console_handler)
    logger.addHandler(error_handler)

    return logger
