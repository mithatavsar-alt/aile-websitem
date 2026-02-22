"""Data fetchers for rebar prices and FX rates."""

from __future__ import annotations

import re
from dataclasses import dataclass
from datetime import date
from typing import Optional

import requests
from bs4 import BeautifulSoup

STATIC_URL = "https://www.statik.com.tr/demir-fiyatlari"
FALLBACK_URL = "https://demirfiyatlari.com/izmir-demir-fiyatlari/"
EVDS_URL = "https://evds2.tcmb.gov.tr/service/evds/series=TP.DK.USD.A.YTL"


@dataclass
class RebarPrices:
    """Structured container for Izmir rebar prices."""

    price_8_10: float
    price_12_32: float
    source: str


def _normalize_number(text: str) -> Optional[float]:
    """Convert a localized numeric string into float.

    Args:
        text: Raw text potentially containing a numeric value.

    Returns:
        Parsed ``float`` value, or ``None`` when parsing fails.
    """
    cleaned = re.sub(r"[^0-9,.-]", "", text).strip()
    if not cleaned:
        return None

    if "," in cleaned and "." in cleaned:
        cleaned = cleaned.replace(".", "").replace(",", ".")
    elif "," in cleaned:
        cleaned = cleaned.replace(",", ".")

    try:
        return float(cleaned)
    except ValueError:
        return None


def _extract_prices_from_html(html: str) -> Optional[tuple[float, float]]:
    """Extract 8-10 and 12-32 rebar prices from HTML text.

    Args:
        html: HTML document as string.

    Returns:
        Tuple of ``(price_8_10, price_12_32)`` if found, otherwise ``None``.
    """
    soup = BeautifulSoup(html, "html.parser")
    text_lines = [line.strip() for line in soup.get_text("\n").splitlines() if line.strip()]

    price_8_10 = None
    price_12_32 = None
    number_pattern = re.compile(r"\d+[\d.,]*")

    for idx, line in enumerate(text_lines):
        target: Optional[str] = None
        if re.search(r"\b8\s*[-/]\s*10\b", line):
            target = "8-10"
        elif re.search(r"\b12\s*[-/]\s*32\b", line):
            target = "12-32"

        if not target:
            continue

        candidate_region = " ".join(text_lines[idx : min(idx + 3, len(text_lines))])
        numbers = number_pattern.findall(candidate_region)
        numeric_values = [_normalize_number(item) for item in numbers]
        numeric_values = [item for item in numeric_values if item is not None]
        if not numeric_values:
            continue

        value = max(numeric_values)
        if target == "8-10":
            price_8_10 = value
        if target == "12-32":
            price_12_32 = value

    if price_8_10 is None or price_12_32 is None:
        return None
    return price_8_10, price_12_32


def _download(url: str, timeout: int = 15) -> str:
    """Download a webpage and return its HTML body.

    Args:
        url: HTTP URL to fetch.
        timeout: Request timeout in seconds.

    Returns:
        Response text body.

    Raises:
        requests.RequestException: If network or HTTP errors occur.
    """
    response = requests.get(url, timeout=timeout)
    response.raise_for_status()
    return response.text


def fetch_izmir_rebar_prices() -> RebarPrices:
    """Fetch Izmir rebar prices from primary source with fallback support.

    Returns:
        ``RebarPrices`` with 8-10 and 12-32 values.

    Raises:
        RuntimeError: If both sources fail to provide valid prices.
    """
    for source_name, url in (("static.com.tr", STATIC_URL), ("demirfiyatlari.com", FALLBACK_URL)):
        try:
            html = _download(url)
            parsed = _extract_prices_from_html(html)
            if parsed:
                price_8_10, price_12_32 = parsed
                return RebarPrices(price_8_10=price_8_10, price_12_32=price_12_32, source=source_name)
        except requests.RequestException:
            continue

    raise RuntimeError("Unable to fetch Izmir rebar prices from both configured sources.")


def fetch_usd_try_from_evds(target_date: date, api_key: str, timeout: int = 15) -> float:
    """Fetch USD/TRY closing value from TCMB EVDS API for a specific date.

    Args:
        target_date: Date for which FX value is requested.
        api_key: EVDS API key.
        timeout: Request timeout in seconds.

    Returns:
        USD/TRY value as float.

    Raises:
        RuntimeError: If API response does not include a valid USD/TRY value.
        requests.RequestException: If network or HTTP errors occur.
    """
    date_str = target_date.strftime("%d-%m-%Y")
    params = {
        "startDate": date_str,
        "endDate": date_str,
        "type": "json",
        "key": api_key,
    }
    response = requests.get(EVDS_URL, params=params, timeout=timeout)
    response.raise_for_status()
    payload = response.json()

    items = payload.get("items", [])
    if not items:
        raise RuntimeError(f"No EVDS data returned for {target_date.isoformat()}.")

    raw_value = items[0].get("TP_DK_USD_A_YTL")
    value = _normalize_number(str(raw_value)) if raw_value is not None else None
    if value is None:
        raise RuntimeError("EVDS response did not contain a parseable USD/TRY value.")

    return value
