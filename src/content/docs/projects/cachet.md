---
title: Cachet
description: A load balancer for LLM replicas that sends each request where its prompt is already cached. Finished.
owner: Kar6677thik
repo: Kar6677thik/cachet
repoCommit: 832b1be
commandsRun: 2026-12-22
sidebar:
  order: 11
---

Cachet sits in front of several OpenAI-compatible LLM servers and routes each request to the one most likely to hold its prompt prefix in cache, without letting any one server's queue pile up. When everything is full it answers 429 straight away instead of timing out.

**Code:** [Kar6677thik/cachet](https://github.com/Kar6677thik/cachet). On my laptop the folder is called `warmpath`, its old name. · **Stack:** Python 3.12, FastAPI, vLLM or llama.cpp behind it

## Pick it up

- **State:** all seven milestones done. Only Dependabot PRs are open.
- **If you continue:** the router misses its own speed targets because it tokenizes in one Python process. Moving tokenization off the event loop, or running several workers, is the obvious next step.

## Run it

In WSL or Linux, with [uv](https://docs.astral.sh/uv/) **0.13.7** and make. No GPU or model needed for the demo:

```sh
make setup
make demo      # three stub replicas: round-robin first, then cache-aware routing
make check     # lint, types, tests
make help      # every target
```

**Checked 22 Dec 2026** on a fresh clone: `make setup` and `make check` passed (230 tests, 1 skipped because it needs downloaded model files). `make demo` was not run.

Real benchmarks run on Kaggle's free GPUs, never on the laptop: `make kaggle KAGGLE_USER=<user> EXPS="k-pilot k-policies"`.

## Where the code starts

| Read | For |
| --- | --- |
| `src/cachet/domain/prefix.py` | cutting a prompt into 16-token blocks and hash-chaining them |
| `src/cachet/domain/routing.py`, `scoring.py` | the five policies and the 3:3:2 score (prefix, queue, free cache) |
| `src/cachet/application/admission.py` | the queue that sheds load |
| `src/cachet/application/proxy.py` | streaming, deadlines and the single safe retry |
| `loadgen/` | the load generator |

## The ideas to be able to explain

- **Hash chain:** each block's hash covers everything before it, so one hash names a whole prefix and lookup is cheap.
- **Why not pure cache affinity?** Popular prefixes would all land on one server and its queue would explode. The score trades cache hits against queue length.
- **Open-loop load:** requests arrive on a schedule whether or not earlier ones finished. A closed loop slows down with the server and hides the problem.

## Numbers

Three vLLM replicas of a 1.5B model on two T4 GPUs; relative results, not production figures. Conditions are in the [README](https://github.com/Kar6677thik/cachet#results).

| | Result |
| --- | --- |
| p95 time to first token on real chat, against round-robin | **−56%** at 0.8× load, **−80%** at 1.1× |
| Failed requests at 3× overload, admission control off, then on | **60.9% → 0%** |
| Router overhead, p50 | +1.95 ms, target 1 ms: **missed** |

Auto-tuning the weights found nothing better than the hand-set ones. That null result is worth telling.
