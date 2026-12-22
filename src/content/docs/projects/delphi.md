---
title: DELPHI
description: Fraud decisions that ask the one question most likely to reveal the truth. Live, all ten milestones closed.
owner: Kar6677thik
repo: Kar6677thik/DELPHI
repoCommit: 80ed9fc
commandsRun: 2026-12-22
sidebar:
  order: 10
---

DELPHI is my proof of concept for Virtusa Jatayu Season 6 (behavioural fraud intelligence). It keeps a Bayesian belief over competing explanations of a payment (genuine, account takeover, coerced victim, mule, unexplained…) and picks the next question, check or freeze by how much it would settle the matter, minus what it costs an innocent customer.

**Live:** [delphi.karthiksurkanti.in](https://delphi.karthiksurkanti.in), behind a login · **Code:** [Kar6677thik/DELPHI](https://github.com/Kar6677thik/DELPHI) · **Stack:** Python 3.12, FastAPI, PostgreSQL 16, React and TypeScript

## Pick it up

- **State:** milestones M0 to M9 are closed. The README still says "M1 implemented"; ignore it and read [`docs/25-milestones.md`](https://github.com/Kar6677thik/DELPHI/blob/main/docs/25-milestones.md).
- **What isn't done:** [`docs/tech-debt.md`](https://github.com/Kar6677thik/DELPHI/blob/main/docs/tech-debt.md) is the honest list. The ones to know before a demo:
  - **Story S-4 (the unknown-typology reveal) is a known failure.** Don't promise it.
  - The LLM narratives have never run against the real API. The live site uses the built-in templates.
  - The learning run on the demo data produced a candidate *worse* than its parent.
- **Before presenting:** [`docs/reports/pitch-support.md`](https://github.com/Kar6677thik/DELPHI/blob/main/docs/reports/pitch-support.md) has the 7-minute running order and which numbers may be quoted.

## Run it

The whole stack, in Docker:

```sh
docker compose up --build       # api on :8000, web on http://localhost:5173
docker compose exec api delphi seed --if-empty --profile test --personas
```

The local sign-in is in [`CONTRIBUTING.md`](https://github.com/Kar6677thik/DELPHI/blob/main/CONTRIBUTING.md#local-setup).

## Test it

```sh
git config core.hooksPath .githooks     # once
cd backend && uv sync --frozen
uv run delphi kb validate ../kb         # the knowledge base
uv run pytest                           # integration tests skip without a database
cd ../frontend && pnpm install --frozen-lockfile && pnpm test
```

Integration tests need `docker compose up -d postgres` and `DELPHI_TEST_DATABASE_URL`. They create and drop databases, so never point that at one you care about.

**Checked 22 Dec 2026** on a fresh clone, on Windows without a database: the knowledge base is valid and 1,214 backend tests passed in about 9 minutes; 1,414 were skipped, mostly for want of a database. The frontend and the Compose stack were not run.

## Where the code starts

| Read | For |
| --- | --- |
| `backend/src/delphi/engine/` | the maths: `belief.py` (updates), `planner.py` (which question next), `risk.py` (loss). Pure functions, no database |
| `kb/` | the knowledge base: hypotheses, likelihoods, losses, questions. Changing behaviour usually means changing this, not code |
| `backend/src/delphi/guardian/` | payment-time decisions |
| `backend/src/delphi/navigator/` | the investigator's next best evidence |
| `backend/src/delphi/chase/` | following money that has already left, and what to freeze |
| `backend/tests/golden/` | the demo stories pinned as tests |

`docs/` is the source of truth: if the code and the spec disagree, the spec wins until a PR changes both.

## The ideas to be able to explain

- **Value of information.** A question is worth asking only if some answer would change the decision. In the worked example, an OTP is worth ₹0 against a coerced victim, who will pass it, while asking whether they're on a call is worth about ₹1,686.
- **The LLM never decides.** It only writes narratives ([ADR-0004](https://github.com/Kar6677thik/DELPHI/blob/main/docs/adr/0004-bayesian-core-llm-never-decides.md)).
- **Postgres does everything:** data, job queue, model files and audit log. No Redis, no Kafka ([ADR-0003](https://github.com/Kar6677thik/DELPHI/blob/main/docs/adr/0003-postgresql-only.md)).

## Numbers

Synthetic data with fraud oversampled; say so whenever you quote one. From the [14 December evaluation](https://github.com/Kar6677thik/DELPHI/blob/main/docs/reports/evaluation-eval-2026-12-14.md), B1 being the usual rules-based policy:

| | B1 | DELPHI |
| --- | --- | --- |
| Genuine payments held | 1.1% | **0.2%** |
| Fraud prevented, by value | **₹20.36 cr** | ₹17.77 cr |

So: about a fifth of the false alarms for 87% of the fraud stopped. It does **not** beat B1 on both, and its pre-registered target was missed.

## Deploying

Manual: run the **Deploy** workflow on `main` in GitHub Actions and approve it. Merging alone deploys nothing.
