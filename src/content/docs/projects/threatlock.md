---
title: ThreatLock
description: Spots a stolen login session and revokes it within about 200 ms. Finished, never deployed.
owner: Kar6677thik
repo: Kar6677thik/ThreatLock
repoCommit: 860cc59
commandsRun: 2026-12-22
sidebar:
  order: 16
---

ThreatLock is a small multi-tenant notes app with a security pipeline behind it. Every request becomes an event, five detectors look for account takeover, each organisation's policy decides what to do, and a worker signs the attacker out, tells the admins once, and writes a tamper-evident log entry. It rebuilds the idea in Slack's Anomaly Event Response post.

**Code:** [Kar6677thik/ThreatLock](https://github.com/Kar6677thik/ThreatLock) · **Stack:** .NET 10, React 19, PostgreSQL, Redis Streams

## Pick it up

- **State:** finished apart from M10, putting it on the home server, which was planned and never done.
- **If you continue:** M10 also includes re-running the timing experiments on the server, so the numbers stop being laptop-only.

## Run it

Needs Docker, the .NET 10 SDK and Node 24, in three terminals:

```sh
docker compose -f deploy/compose/docker-compose.yml up -d --wait
scripts/download-geoip.sh                      # without it, impossible travel never fires
dotnet run --project src/ThreatLock.Api        # terminal 1
dotnet run --project src/ThreatLock.Worker     # terminal 2
cd web && npm install && npm run dev           # terminal 3: http://localhost:5173
```

## Test it

```sh
dotnet test --project tests/ThreatLock.Core.Tests    # no Docker
dotnet test                                          # everything; needs Docker
cd web && npm test
```

**Checked 22 Dec 2026** on a fresh clone: 122 core tests and 8 evaluation tests passed. The integration, web and Compose steps were not run.

## Where the code starts

| Read | For |
| --- | --- |
| `src/ThreatLock.Core/Detection/` | the five detectors, one file each, no I/O |
| `src/ThreatLock.Core/Policy/PolicyEvaluator.cs` | six rules in a fixed order, so every decision has one reason |
| `src/ThreatLock.Infrastructure/Response/ResponseJobStore.cs` | claiming jobs with a lease |
| `src/ThreatLock.Worker/Response/ResponseOrchestrator.cs` | carrying out a response that is safe to run twice |
| `src/ThreatLock.Core/Audit/AuditChain.cs` | the hash chain |

## The ideas to be able to explain

- **A JWT alone can't be revoked.** It stays valid until it expires. Checking the session on each request costs about 0.6 ms and makes sign-out immediate.
- **Two queues on purpose.** Events are many and losing one is tolerable, so they use a Redis Stream. Response jobs must never be lost, so they commit in PostgreSQL with the anomaly that caused them.
- **Exactly once is really "safe to repeat".** Each step commits a marker with its effect, so a crashed job can run again without telling anyone twice.

## Numbers

| | Naive | ThreatLock |
| --- | --- | --- |
| Revoked token keeps working | 149.5 s with 2-minute tokens | **rejected on the next request** |
| VPN users wrongly signed out | 499 of 500 | **0 of 500** |
| Notifications after 100 worker crashes, 300 expected | 532 | **300** |
| Time to revoke, p95 | | **199 ms** |

On 1,200 labelled scenarios it caught every attack but signed out 14.3% of benign users, nearly all of them one expected bulk export. Mention that alongside the 100% recall.

## Gotcha

The simulator can pretend to come from any address. That switch must stay off anywhere reachable from the internet.
