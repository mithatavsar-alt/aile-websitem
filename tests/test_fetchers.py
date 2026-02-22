"""Tests for remote data fetchers."""

from __future__ import annotations

from datetime import date

import pytest
import requests

from rebar_tracker import fetchers


class DummyResponse:
    """Simple mock response object for requests tests."""

    def __init__(self, text: str = "", json_data: dict | None = None, status_code: int = 200) -> None:
        self.text = text
        self._json_data = json_data or {}
        self.status_code = status_code

    def raise_for_status(self) -> None:
        """Raise HTTPError if status is not success."""
        if self.status_code >= 400:
            raise requests.HTTPError(f"HTTP {self.status_code}")

    def json(self) -> dict:
        """Return JSON payload."""
        return self._json_data


def test_fetch_rebar_uses_primary_source(monkeypatch: pytest.MonkeyPatch) -> None:
    """Ensure primary source is used when it provides valid prices."""
    html = """
    <table>
      <tr><td>8-10</td><td>24.500</td></tr>
      <tr><td>12-32</td><td>23.750</td></tr>
    </table>
    """

    def fake_get(url: str, timeout: int = 15):
        """Return a successful primary-source response."""
        return DummyResponse(text=html)

    monkeypatch.setattr(fetchers.requests, "get", fake_get)
    result = fetchers.fetch_izmir_rebar_prices()

    assert result.source == "static.com.tr"
    assert result.price_8_10 == 24.5
    assert result.price_12_32 == 23.75


def test_fetch_rebar_fallback_source(monkeypatch: pytest.MonkeyPatch) -> None:
    """Ensure fallback source is used when primary source fails."""
    fallback_html = """
    <div>8-10 25,100</div>
    <div>12-32 24,900</div>
    """

    calls = {"count": 0}

    def fake_get(url: str, timeout: int = 15):
        """Fail once, then return a fallback-source response."""
        calls["count"] += 1
        if calls["count"] == 1:
            raise requests.RequestException("network")
        return DummyResponse(text=fallback_html)

    monkeypatch.setattr(fetchers.requests, "get", fake_get)
    result = fetchers.fetch_izmir_rebar_prices()

    assert result.source == "demirfiyatlari.com"
    assert result.price_8_10 == 25.1
    assert result.price_12_32 == 24.9


def test_fetch_usd_try_from_evds(monkeypatch: pytest.MonkeyPatch) -> None:
    """Ensure EVDS parser extracts USD/TRY correctly."""

    def fake_get(url: str, params: dict, timeout: int = 15):
        """Return a deterministic EVDS payload."""
        assert params["startDate"] == "10-01-2025"
        return DummyResponse(json_data={"items": [{"TP_DK_USD_A_YTL": "30,2500"}]})

    monkeypatch.setattr(fetchers.requests, "get", fake_get)
    value = fetchers.fetch_usd_try_from_evds(date(2025, 1, 10), api_key="KEY")
    assert value == 30.25
