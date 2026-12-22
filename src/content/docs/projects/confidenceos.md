---
title: ConfidenceOS
description: A control-room screen that tells operators which sensors to believe. Hackathon prototype, finished.
owner: Kar6677thik
repo: Kar6677thik/ConfidenceOS
repoCommit: ccb25cb
commandsRun: 2026-12-22
sidebar:
  order: 30
---

Built for ABB's accelerator theme "Next-gen control system interface". Ordinary alarms say what changed; ConfidenceOS scores how far each sensor can be trusted, folds related alarms into one situation, and says what not to rely on and what to do first. It only ever reads; it never controls anything.

**Code:** [Kar6677thik/ConfidenceOS](https://github.com/Kar6677thik/ConfidenceOS) · **Stack:** Python 3.12, FastAPI, SQLite, React

## Pick it up

- **State:** a finished prototype running on a simulator. OPC UA is only a placeholder.
- **One test fails on a clean clone:** `test_studio_automap_requires_publish_before_runtime` publishes without building first, and the code now refuses that. The test is out of date, not the feature.

## Run it

```powershell
cd backend
python -m venv venv; .\venv\Scripts\activate
pip install -r requirements.txt
python -m uvicorn main:app --host 127.0.0.1 --port 8001      # terminal 1

cd frontend; npm install; npm run dev                        # terminal 2: http://127.0.0.1:5174
```

Demo sign-ins, one per role, are in the [README](https://github.com/Kar6677thik/ConfidenceOS#roles-and-demo-credentials). An LLM key is optional; without one the explanations come from fixed rules.

## Test it

```powershell
cd backend; pip install pytest; python -m pytest -q     # pytest isn't in requirements.txt
cd frontend; npm test
```

**Checked 22 Dec 2026** on a fresh clone: 141 backend tests passed and 1 failed (above); 38 frontend tests passed and the frontend builds.

## Where the code starts

| Read | For |
| --- | --- |
| `backend/confidence.py` | the trust score |
| `backend/mass_balance.py` | catching a lying level sensor with physics |
| `backend/advisory.py` | many alarms into one situation, with a first safe action |
| `backend/hmi_compiler.py` | raw tags into a generated screen |
| `backend/simulator.py` | the fake plant |

## The idea to be able to explain

In the 2005 Texas City refinery explosion, the level reading looked safe while the tower overfilled. Comparing flow in with flow out would have shown it. The main demo is built around a vessel like that one.
