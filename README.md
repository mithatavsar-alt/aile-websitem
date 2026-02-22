# Izmir Rebar Daily Tracker

Template project to collect Izmir rebar prices and USD/TRY for a target day.

## Features
- Fetches Izmir rebar prices for **8-10** and **12-32** mm.
- Uses `static.com.tr` first, then falls back to `demirfiyatlari.com`.
- Fetches USD/TRY from **TCMB EVDS API**.
- Stores/updates daily rows in `izmir_rebar_daily.csv`.
- Logs to console and to `logs/error.log` for errors.
- Includes automated tests with `pytest`.

## Project Structure
```
rebar_tracker/
  fetchers.py
  logging_utils.py
  main.py
  pipeline.py
  storage.py
tests/
requirements.txt
README.md
```

## Requirements
- Python 3.10+
- EVDS API key from TCMB

## Installation
```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

## Usage
```bash
export EVDS_API_KEY="YOUR_KEY"
python -m rebar_tracker.main --date 2025-01-10 --output izmir_rebar_daily.csv
```

## Testing
```bash
pytest -q
```

## Notes
- If data sources change HTML layout, parser rules may need updates.
- Duplicate dates in CSV are updated in-place by date key.
