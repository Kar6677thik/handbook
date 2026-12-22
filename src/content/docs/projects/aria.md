---
title: ARIA
description: An inventory co-pilot over SAP exports, with demand forecasts, reorder plans and vendor scores. Unfinished prototype.
owner: Kar6677thik
repo: Kar6677thik/ARIA
repoCommit: "0069526"
commandsRun: 2026-12-22
sidebar:
  order: 31
---

ARIA reads SAP-style CSV exports, forecasts demand per product, projects when stock will run out, suggests orders, and scores vendors. A chat page answers questions through Gemini. The repository has no README, so this page is the only guide.

**Code:** [Kar6677thik/ARIA](https://github.com/Kar6677thik/ARIA) · **Stack:** Python, FastAPI, SQLite, React

## Pick it up

- **Working:** ingestion, forecasting (moving average, SARIMA, Prophet, XGBoost, with a selector), stock projection, reorder plans, ABC/XYZ classes, vendor scores and scenarios.
- **Empty folders, never written:** `alerts`, `anomaly`, `patterns` and `self_evaluation` under `backend/app/services/`. The Alerts and Patterns pages show seeded rows, not detections.
- **The plan:** [`prd.md`](https://github.com/Kar6677thik/ARIA/blob/main/prd.md). It names PostgreSQL and Docker Compose; neither exists yet.

## Run it

```powershell
cd backend
python -m venv .venv; .\.venv\Scripts\activate
pip install -r requirements.txt
python scripts/seed_all.py                       # creates the database with sample data
python -m uvicorn app.main:app --port 8000       # terminal 1

cd frontend; npm install; npm run dev            # terminal 2: http://localhost:5173
```

Use `seed_all.py`, not `setup_system.py`. The second one runs the real pipeline but needs CSVs in `data/sample/`, which git ignores, so a fresh clone doesn't have them. Chat needs a Gemini API key; the rest works without.

**Checked 22 Dec 2026** on a fresh clone: the seed script, the backend import and the frontend build all worked. There are no tests, and no page was opened in a browser.

## Where the code starts

| Read | For |
| --- | --- |
| `backend/app/api/v1/routes.py` | every endpoint |
| `backend/app/services/forecasting/pipeline.py`, `selector.py` | running the models and picking one |
| `backend/app/services/cascade/` | from forecast to stock-out date to order |
| `backend/app/services/vendor/vrs_calculator.py` | the vendor score |
| `column_map.yaml` | matching SAP column names to ours |
