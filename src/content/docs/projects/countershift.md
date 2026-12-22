---
title: CounterShift
description: Fraud counters that move from PostgreSQL to Redis while serving traffic, with no failed requests. Finished.
owner: Kar6677thik
repo: Kar6677thik/CounterShift
repoCommit: 85ef9f5
commandsRun: 2026-12-22
sidebar:
  order: 18
---

CounterShift answers questions like "more than 5 failed payments on this card in 10 minutes?". The interesting part is that it changes its own database underneath live traffic, one reversible step at a time, by editing a config file.

**Code:** [Kar6677thik/CounterShift](https://github.com/Kar6677thik/CounterShift) · **Stack:** .NET 10, PostgreSQL, Redis, k6, Prometheus and Grafana

## Pick it up

- **State:** finished.
- **Known gaps:** one latency spike in the rehearsal was never explained, and events aren't deduplicated, so a retried event counts twice ([ADR 0005](https://github.com/Kar6677thik/CounterShift/blob/main/docs/adr/0005-no-dedup-in-v1.md)).

## Run it

Only Docker needed; this uses the published image:

```sh
docker compose -f deploy/compose/docker-compose.yml -f deploy/compose/docker-compose.ghcr.yml up -d
curl localhost:8080/readyz
load/demo.sh        # the whole migration, with an outage in the middle
```

`curl localhost:8080/admin/storage-mode` shows the current phase. Change it by editing `deploy/compose/mode/storage-mode.json`.

## Test it

```sh
dotnet test --project tests/CounterShift.Domain.Tests    # no Docker
dotnet test --solution CounterShift.slnx                 # everything; needs Docker
```

**Checked 22 Dec 2026** on a fresh clone: 46 domain tests passed. The tests that need Docker, and the demo, were not run.

## Where the code starts

| Read | For |
| --- | --- |
| `src/CounterShift.Storage/CounterStore.cs` | the facade that writes to one store or both |
| `src/CounterShift.Storage/Migration/` | rollout hashing, shadow comparison, backfill |
| `src/CounterShift.Domain/Time/WindowDecomposer.cs` | covering a window with the fewest buckets |
| `src/CounterShift.Storage.Postgres/PostgresCounterBackend.cs` | the atomic upsert, in sorted order |
| [`docs/runbooks/migration.md`](https://github.com/Kar6677thik/CounterShift/blob/main/docs/runbooks/migration.md) | **reusable:** every phase with its check and its undo |

## The ideas to be able to explain

- **The order of a live migration:** write to both, backfill what can no longer change, compare reads in the shadows, shift reads a few percent at a time, swap, then stop the old writes. Each step can be undone.
- **Lost updates.** Reading, adding one and writing back kept 1,050 of 50,000 increments. One atomic upsert kept all of them.
- **Deadlocks come from lock order.** Sorting the rows before writing took 297 deadlocks in 300 statements down to zero.
- **`string.GetHashCode()` differs between processes,** so it can't decide which customers get a rollout. Use a stable hash.

## Numbers

A full migration and a rollback at 600 requests a second: **371,832 requests, none failed**, no mismatches in 36,491 comparisons, and a rollback that took effect in 333 ms. One laptop.
