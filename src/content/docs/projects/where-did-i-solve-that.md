---
title: Where did I solve that?
description: Find the project and file where I already worked out a problem.
owner: Kar6677thik
sidebar:
  order: 1
---

Look here before solving something twice, or before an interview. Each row points at the code and at the note that explains the choice.

## Failures and retries

| Problem | Project | Code | Why it's done that way |
| --- | --- | --- | --- |
| Tell everyone exactly once, even if the sender crashes (outbox) | [NoiseCut](/projects/noisecut/) | [`DeliveryDispatcher.cs`](https://github.com/Kar6677thik/noisecut/blob/main/src/NoiseCut.Notifier/DeliveryDispatcher.cs) | [ADR 0007](https://github.com/Kar6677thik/noisecut/blob/main/docs/adr/0007-transactional-outbox.md) |
| Process a stream without losing or repeating work | [NoiseCut](/projects/noisecut/) | [`CheckpointStore.cs`](https://github.com/Kar6677thik/noisecut/blob/main/src/NoiseCut.Infrastructure/Postgres/CheckpointStore.cs) | [ADR 0005](https://github.com/Kar6677thik/noisecut/blob/main/docs/adr/0005-checkpoint-state-with-offsets.md) |
| Stop a paused "zombie" worker from overwriting its replacement (fencing) | [NoiseCut](/projects/noisecut/) | [`CheckpointStore.cs`](https://github.com/Kar6677thik/noisecut/blob/main/src/NoiseCut.Infrastructure/Postgres/CheckpointStore.cs) | [ADR 0014](https://github.com/Kar6677thik/noisecut/blob/main/docs/adr/0014-fencing-tokens-and-static-membership.md) |
| Job queue in PostgreSQL with leases and `SKIP LOCKED` | [ThreatLock](/projects/threatlock/) | [`ResponseJobStore.cs`](https://github.com/Kar6677thik/ThreatLock/blob/main/src/ThreatLock.Infrastructure/Response/ResponseJobStore.cs) | [ADR 0003](https://github.com/Kar6677thik/ThreatLock/blob/main/docs/adr/0003-event-transport-redis-streams-and-postgres-jobs.md) |
| The same, in Python | [DELPHI](/projects/delphi/) | [`jobs.py`](https://github.com/Kar6677thik/DELPHI/blob/main/backend/src/delphi/platform/jobs.py) | [ADR 0003](https://github.com/Kar6677thik/DELPHI/blob/main/docs/adr/0003-postgresql-only.md) |
| Circuit breaker, and falling back when Redis dies | [Flux](/projects/flux/) | [`ResilientRateLimiter.cs`](https://github.com/Kar6677thik/Flux/blob/main/src/Flux.Gateway/RateLimiting/ResilientRateLimiter.cs) | [ADR 0010](https://github.com/Kar6677thik/Flux/blob/main/docs/adr/0010-resilience-polly-fail-fast-client.md) |
| Fail open or fail closed? | [Flux](/projects/flux/) | [`ResilientRateLimiter.cs`](https://github.com/Kar6677thik/Flux/blob/main/src/Flux.Gateway/RateLimiting/ResilientRateLimiter.cs) | [ADR 0005](https://github.com/Kar6677thik/Flux/blob/main/docs/adr/0005-per-route-failure-policy.md) |
| Prove that a retry doesn't charge twice | [Faultline](/projects/faultline/) | [`verifier.py`](https://github.com/Kar6677thik/faultline/blob/main/src/faultline/verifier.py) | [Walkthrough](https://github.com/Kar6677thik/faultline/blob/main/docs/learning/walkthrough.md) |
| Shrink a failing case to the smallest one | [Faultline](/projects/faultline/) | [`reduction.py`](https://github.com/Kar6677thik/faultline/blob/main/src/faultline/reduction.py) | [Reduction](https://github.com/Kar6677thik/faultline/blob/main/docs/learning/reduction.md) |

## Load and limits

| Problem | Project | Code | Why it's done that way |
| --- | --- | --- | --- |
| Rate limit shared by several servers (token bucket) | [Flux](/projects/flux/) | [`token_bucket.lua`](https://github.com/Kar6677thik/Flux/blob/main/src/Flux.Gateway/RateLimiting/token_bucket.lua) | [ADR 0002](https://github.com/Kar6677thik/Flux/blob/main/docs/adr/0002-token-bucket.md) |
| Shed load instead of timing out (admission control) | [Cachet](/projects/cachet/) | [`admission.py`](https://github.com/Kar6677thik/cachet/blob/main/src/cachet/application/admission.py) | [Design](https://github.com/Kar6677thik/cachet/blob/main/docs/design.md) |
| Route to the server that already has the data | [Cachet](/projects/cachet/) | [`routing.py`](https://github.com/Kar6677thik/cachet/blob/main/src/cachet/domain/routing.py) | [Design](https://github.com/Kar6677thik/cachet/blob/main/docs/design.md) |
| Batch requests for a model, with time limits | [Sift](/projects/sift/) | [`engine.py`](https://github.com/Kar6677thik/sift/blob/main/src/sift/serving/engine.py) | [Design](https://github.com/Kar6677thik/sift/blob/main/docs/design.md) |
| Measure latency without fooling yourself | [Flux](/projects/flux/) | [`README.md`](https://github.com/Kar6677thik/Flux/blob/main/bench/README.md) | [Coordinated omission](https://github.com/Kar6677thik/Flux/blob/main/docs/concepts/coordinated-omission.md) |

## Data and migrations

| Problem | Project | Code | Why it's done that way |
| --- | --- | --- | --- |
| Change databases under live traffic | [CounterShift](/projects/countershift/) | [`CounterStore.cs`](https://github.com/Kar6677thik/CounterShift/blob/main/src/CounterShift.Storage/CounterStore.cs) | [Runbook](https://github.com/Kar6677thik/CounterShift/blob/main/docs/runbooks/migration.md) |
| Compare old and new answers silently (shadow reads) | [CounterShift](/projects/countershift/) | [`ShadowComparer.cs`](https://github.com/Kar6677thik/CounterShift/blob/main/src/CounterShift.Storage/Migration/ShadowComparer.cs) | [ADR 0011](https://github.com/Kar6677thik/CounterShift/blob/main/docs/adr/0011-parity-classification.md) |
| Roll out to a stable percentage of users | [CounterShift](/projects/countershift/) | [`Rollout.cs`](https://github.com/Kar6677thik/CounterShift/blob/main/src/CounterShift.Storage/Migration/Rollout.cs) | [ADR 0010](https://github.com/Kar6677thik/CounterShift/blob/main/docs/adr/0010-rollout-hashing.md) |
| Increment counters without losing any or deadlocking | [CounterShift](/projects/countershift/) | [`PostgresCounterBackend.cs`](https://github.com/Kar6677thik/CounterShift/blob/main/src/CounterShift.Storage.Postgres/PostgresCounterBackend.cs) | [ADR 0006](https://github.com/Kar6677thik/CounterShift/blob/main/docs/adr/0006-atomic-upsert-with-sorted-keys.md) |
| Count over a sliding window cheaply | [CounterShift](/projects/countershift/) | [`WindowDecomposer.cs`](https://github.com/Kar6677thik/CounterShift/blob/main/src/CounterShift.Domain/Time/WindowDecomposer.cs) | [ADR 0002](https://github.com/Kar6677thik/CounterShift/blob/main/docs/adr/0002-granularities-and-rounding.md) |
| Late and out-of-order events (watermarks) | [NoiseCut](/projects/noisecut/) | [`WindowedCountEvaluator.cs`](https://github.com/Kar6677thik/noisecut/blob/main/src/NoiseCut.Core/Evaluation/WindowedCountEvaluator.cs) | [ADR 0012](https://github.com/Kar6677thik/noisecut/blob/main/docs/adr/0012-event-time-with-ticks.md) |

## Security

| Problem | Project | Code | Why it's done that way |
| --- | --- | --- | --- |
| Revoke a JWT before it expires | [ThreatLock](/projects/threatlock/) | [`SessionValidation.cs`](https://github.com/Kar6677thik/ThreatLock/blob/main/src/ThreatLock.Api/Auth/SessionValidation.cs) | [ADR 0002](https://github.com/Kar6677thik/ThreatLock/blob/main/docs/adr/0002-short-lived-jwt-plus-server-side-session-check.md) |
| A log nobody can edit quietly (hash chain) | [ThreatLock](/projects/threatlock/) | [`AuditChain.cs`](https://github.com/Kar6677thik/ThreatLock/blob/main/src/ThreatLock.Core/Audit/AuditChain.cs) | [ADR 0005](https://github.com/Kar6677thik/ThreatLock/blob/main/docs/adr/0005-audit-log-per-org-sha256-hash-chain.md) |
| Store and check API keys | [Flux](/projects/flux/) | [`ApiKeyAuthenticator.cs`](https://github.com/Kar6677thik/Flux/blob/main/src/Flux.Gateway/Auth/ApiKeyAuthenticator.cs) | [ADR 0003](https://github.com/Kar6677thik/Flux/blob/main/docs/adr/0003-api-keys-sha256-bearer.md) |

## Search, models and decisions

| Problem | Project | Code | Why it's done that way |
| --- | --- | --- | --- |
| Combine keyword and embedding search | [Sift](/projects/sift/) | [`fusion.py`](https://github.com/Kar6677thik/sift/blob/main/src/sift/domain/fusion.py) | [Design](https://github.com/Kar6677thik/sift/blob/main/docs/design.md) |
| Is this improvement real, or noise? | [Sift](/projects/sift/) | [`stats.py`](https://github.com/Kar6677thik/sift/blob/main/src/sift/domain/stats.py) | [ADR 0003](https://github.com/Kar6677thik/sift/blob/main/docs/adr/0003-evaluation-protocol.md) |
| Speed up regex search with an index | [Trigrep](/projects/trigrep/) | [`planner.py`](https://github.com/Kar6677thik/trigrep/blob/main/src/trigrep/domain/planner.py) | [Soundness proof](https://github.com/Kar6677thik/trigrep/blob/main/docs/soundness.md) |
| Choose the next question to ask (value of information) | [DELPHI](/projects/delphi/) | [`planner.py`](https://github.com/Kar6677thik/DELPHI/blob/main/backend/src/delphi/engine/planner.py) | [ADR 0005](https://github.com/Kar6677thik/DELPHI/blob/main/docs/adr/0005-lookahead-voi-passive-first.md) |
| Use an LLM without letting it decide | [DELPHI](/projects/delphi/) | [`belief.py`](https://github.com/Kar6677thik/DELPHI/blob/main/backend/src/delphi/engine/belief.py) | [ADR 0004](https://github.com/Kar6677thik/DELPHI/blob/main/docs/adr/0004-bayesian-core-llm-never-decides.md) |
| Replay a simulation exactly | [Pitfall](/projects/pitfall/) | [`replay.ts`](https://github.com/Kar6677thik/pitfall/blob/main/src/sim/replay.ts) | [Engine rules](https://github.com/Kar6677thik/pitfall/blob/main/docs/ENGINE.md) |

## How Python works

| Problem | Project | Code | Why it's done that way |
| --- | --- | --- | --- |
| Fork, spawn and forkserver | [Kiln](/projects/kiln/) | [`fork.py`](https://github.com/Kar6677thik/Kiln/blob/main/src/kiln/launch/fork.py) | [Start methods](https://github.com/Kar6677thik/Kiln/blob/main/docs/concepts/start-methods.md) |
| Why forked workers use more and more memory | [Kiln](/projects/kiln/) | [`gcmodes.py`](https://github.com/Kar6677thik/Kiln/blob/main/src/kiln/memory/gcmodes.py) | [Copy-on-write](https://github.com/Kar6677thik/Kiln/blob/main/docs/concepts/copy-on-write.md) |
| Threads, asyncio, subinterpreters or no GIL? | [Kiln](/projects/kiln/) | [`gilwatch.py`](https://github.com/Kar6677thik/Kiln/blob/main/src/kiln/worker/gilwatch.py) | [Free-threading](https://github.com/Kar6677thik/Kiln/blob/main/docs/concepts/free-threading.md) |

## Learn it from zero

Three repositories have notes written for a beginner, useful without the code:

- [Flux concepts](https://github.com/Kar6677thik/Flux/tree/main/docs/concepts): caching, circuit breakers, load balancing, percentiles.
- [Kiln concepts](https://github.com/Kar6677thik/Kiln/tree/main/docs/concepts): processes, signals, memory, the GIL.
- [Pitfall's practice ladder](https://github.com/Kar6677thik/pitfall/blob/main/docs/practice/README.md): 12 system design lessons and 36 problems.
