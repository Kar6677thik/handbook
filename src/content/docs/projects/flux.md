---
title: Flux
description: An API gateway whose rate limits hold across several instances, and keep working when Redis doesn't. Finished.
owner: Kar6677thik
repo: Kar6677thik/Flux
repoCommit: 01141ba
commandsRun: 2026-12-22
sidebar:
  order: 15
---

Flux sits in front of an API, works out which merchant is calling from their key, and enforces that merchant's limit. The limit is shared by every gateway instance through one atomic Redis script. If Redis dies, payments carry on under a smaller local limit and refunds are refused.

**Code:** [Kar6677thik/Flux](https://github.com/Kar6677thik/Flux) · **Stack:** .NET 10, YARP, Redis, PostgreSQL

## Pick it up

- **State:** finished. Deliberately not deployed; it publishes images instead ([ADR 0011](https://github.com/Kar6677thik/Flux/blob/main/docs/adr/0011-no-home-server-deploy-publish-images.md)).
- **Known gap:** when Redis hangs without closing its connections, requests take 60 to 75 ms longer for about two seconds, until the circuit breaker opens.

## Run it

Only Docker needed; this uses the published images:

```sh
docker compose -f deploy/compose/docker-compose.yml -f deploy/compose/docker-compose.ghcr.yml --profile single up -d
curl localhost:8080/readyz
```

The development API keys and the outage demo (`bench/demo.sh`) are in the [README](https://github.com/Kar6677thik/Flux#run-it). Use `--profile cluster` for three gateways behind nginx.

## Test it

```sh
dotnet test --project tests/Flux.Gateway.UnitTests       # no Docker
dotnet test                                      # everything; needs Docker
```

**Checked 22 Dec 2026** on a fresh clone: 47 gateway unit tests and 10 backend tests passed. The integration tests and the Compose stack were not run.

## Where the code starts

| Read | For |
| --- | --- |
| `src/Flux.Gateway/RateLimiting/token_bucket.lua` | the whole algorithm, in one short script |
| `src/Flux.Gateway/RateLimiting/ResilientRateLimiter.cs` | what happens when Redis is slow or gone |
| `src/Flux.Gateway/Auth/ApiKeyAuthenticator.cs` | key lookup and its two caches |
| `src/Flux.Gateway/Program.cs` | the order of the middleware |
| `docs/concepts/` | a short note on every idea used here |

## The ideas to be able to explain

- **Token bucket over fixed window.** With fixed windows a client can spend two windows' worth across the boundary: 200 of 200 requests got through on a 10-a-second plan. A bucket let through 10 to 12.
- **Why Lua.** Read, refill and take must be one step, or two gateways spend the same token. The script also uses Redis's clock, so the gateways' clocks don't matter.
- **Fail open or closed is a business choice.** Blocking payments loses sales; allowing unlimited refunds loses money.

## Numbers

| | Without the fix | Flux |
| --- | --- | --- |
| Admitted across 3 instances, limit 610 | 1,822 to 1,825 | **608 to 609** |
| Redis outage | 5.5 s stalls, then errors | payments **100% served**, refunds refused in about 1.1 ms |
| Added latency at 500 requests a second | | **p50 0.30 to 0.71 ms** |

One laptop; the method is in [`docs/reports/`](https://github.com/Kar6677thik/Flux/tree/main/docs/reports).
