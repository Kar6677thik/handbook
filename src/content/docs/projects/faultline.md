---
title: Faultline
description: Breaks a backend on purpose, then checks the database to see whether its business rules survived. One milestone left.
owner: Kar6677thik
repo: Kar6677thik/faultline
repoCommit: 676cefc
commandsRun: 2026-12-22
sidebar:
  order: 14
---

Faultline runs an application in throwaway containers, injects a failure (a lost response, a dropped database connection, a crash), and then reads the real database to check that nobody was charged twice. An HTTP 200 proves nothing here; the ledger does.

**Code:** [Kar6677thik/faultline](https://github.com/Kar6677thik/faultline) · **Stack:** Python 3.12 or 3.13, FastAPI, PostgreSQL, Docker, Toxiproxy

## Pick it up

- **State:** M1 to M3 are complete. **M4 is unfinished:** the 20-trial calibration, CI and resource measurements. The list is in [`docs/implementation-status.md`](https://github.com/Kar6677thik/faultline/blob/main/docs/implementation-status.md).
- **Next step:** run the two calibration commands from the [README](https://github.com/Kar6677thik/faultline#calibration-the-second-domain-and-ci) and record the results.

## Run it

Linux or WSL only, with uv and a running Docker. PowerShell won't work.

```sh
uv sync --frozen
scripts/build-images.sh        # rebuild after any change in src/
.venv/bin/faultline doctor

.venv/bin/faultline run examples/orders/lost-response.yaml --variant unsafe     # finds two debits
.venv/bin/faultline run examples/orders/lost-response.yaml --variant correct    # one debit, passes
.venv/bin/faultline serve                                                       # browse the evidence
```

## Test it

```sh
uv run pytest -q                                                     # no Docker
FAULTLINE_INTEGRATION=1 uv run pytest -q tests/test_integration.py   # real containers, 20 minutes or more
```

**Checked 22 Dec 2026** on a fresh clone: 374 tests passed and 44 Docker ones were skipped. The container runs above were not repeated.

## Where the code starts

| Read | For |
| --- | --- |
| `src/faultline/engine.py` | one experiment from start to verdict |
| `src/faultline/faults.py`, `proxy.py` | what can be broken, and proof that it was |
| `src/faultline/verifier.py` | the rules checked against the database |
| `src/faultline/reduction.py` | shrinking a failure to its smallest form |
| `docs/learning/README.md` | the plain-language tour, with a full purchase walked through |

## The ideas to be able to explain

- **Why retries double-charge.** The payment succeeds, the reply is lost, and the client tries again. An idempotency key stored in the same transaction as the debit fixes it.
- **The verifier is independent.** It has its own read-only connection and isn't told which variant ran, so it can't be fooled by the application.
- **Inconclusive isn't a pass.** If the fault never took effect, the run can't pass.

## Gotchas

- `run` exits **1** when it finds a defect. With the unsafe variant that is the expected result, so a script using `set -e` must allow for it.
- Clean up with `faultline clean --run <id>`, never a system-wide Docker prune.
- `replay` refuses to run if the code or images have changed since the saved run.
