"""Pytest configuration for local import resolution."""

from __future__ import annotations

import sys
from pathlib import Path


def pytest_sessionstart(session) -> None:
    """Ensure project root is available on ``sys.path`` during tests."""
    root = Path(__file__).resolve().parents[1]
    if str(root) not in sys.path:
        sys.path.insert(0, str(root))
