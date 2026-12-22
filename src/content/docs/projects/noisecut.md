---
title: NoiseCut
description: Turns a stream of order events into a few alerts worth reading. Finished; not running anywhere.
owner: Kar6677thik
repo: Kar6677thik/noisecut
repoCommit: 73ccc67
commandsRun: 2026-12-22
sidebar:
  order: 17
---

NoiseCut watches a food-delivery platform's order events and alerts on real incidents: late kitchens, cancellation spikes, orders nobody collected. One incident becomes one message, and a crash neither loses an alert nor repeats it.

**Code:** [Kar6677thik/noisecut](https://github.com/Kar6677thik/noisecut) · **Stack:** .NET 10, Redpanda (Kafka API), PostgreSQL, Prometheus and Grafana

## Pick it up

- **State:** finished. The README describes a k3s deployment, but it **isn't live**: the workflow's last run built the images and skipped the deploy step. Run it locally.

## Run it

Only Docker needed:

```sh
docker compose -f deploy/compose/docker-compose.yml up -d --build
NO_START=1 ./scripts/demo.sh        # three incidents; waits for each alert
```

The dashboard is at `http://localhost:8080` and Grafana at `http://localhost:3000`. Simulated time runs 10 times faster than real time.

## Test it

```sh
dotnet test --project tests/NoiseCut.Core.Tests          # no Docker
dotnet test --project tests/NoiseCut.IntegrationTests    # needs Docker
```

**Checked 22 Dec 2026** on a fresh clone: 118 core tests passed. The integration tests and the Compose stack were not run.

## Where the code starts

| Read | For |
| --- | --- |
| `src/NoiseCut.Core/Evaluation/` | the rules engine: windows, ratios and absence timers, no I/O |
| `src/NoiseCut.Engine/Robust/CheckpointedStage.cs` | saving state and offset together |
| `src/NoiseCut.Infrastructure/Postgres/CheckpointStore.cs` | the epoch check that stops a zombie engine |
| `src/NoiseCut.Notifier/CandidateIntake.cs` | dropping duplicates |
| `src/NoiseCut.Notifier/DeliveryDispatcher.cs` | the outbox |

## The ideas to be able to explain

- **Event time and watermarks.** Windows follow when things happened, not when they arrived. A consumer that stalls for two minutes then raises no false alarms; the wall-clock version raised 1,434.
- **State and offset in one transaction.** A crash can only replay events, never lose them, and replays produce the same alert keys, so they're dropped as duplicates.
- **Fencing tokens.** A paused engine that wakes up after being replaced carries an old epoch, so its writes are refused.

## Numbers

| Eight restaurants failing at once | Naive | NoiseCut |
| --- | --- | --- |
| Incidents detected | 8 of 8 | 8 of 8 |
| Notifications sent | 1,110 | **2** |

It also came through 20 forced kills with 21 of 21 incidents caught and no duplicates. Each failure can be replayed: `NOISECUT_PROFILE=naive` turns the fixes off. Run `docker compose … down -v` before switching.
