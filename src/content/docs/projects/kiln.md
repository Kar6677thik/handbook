---
title: Kiln
description: A job server built from scratch to learn how Python really works. Halfway, at milestone K5 of ten.
owner: Kar6677thik
repo: Kar6677thik/Kiln
repoCommit: 08ff688
commandsRun: 2026-12-22
sidebar:
  order: 20
---

Kiln is a small server in the style of gunicorn and Celery: a master process looks after worker processes and hands them jobs. Each milestone recreates a real production incident (Instagram's copy-on-write memory growth, a blocked event loop, a memory leak), measures it, fixes it and explains it.

**Code:** [Kar6677thik/Kiln](https://github.com/Kar6677thik/Kiln) · **Stack:** Python 3.13 to 3.15 including the free-threaded build, standard library only at run time

## Pick it up

- **Where I left off:** K0 to K4 are done. **K5, the async gateway and event-loop watchdog, is built and waiting for my review.** Its branch, `milestone/k5-gateway`, exists only on my laptop: push it first.
- **To review it:** read `docs/tours/K5.md` and `docs/labs/K5-blocked-loop.md` on that branch, run the lab, then sign it off.
- **After that:** [K6, the leak lab](https://github.com/Kar6677thik/Kiln/blob/main/docs/milestones/K6-leak-lab.md). The order through K10 is in the [roadmap](https://github.com/Kar6677thik/Kiln/blob/main/docs/milestones/README.md).

## Run it

In WSL Debian:

```sh
./scripts/dev.sh doctor        # what this machine still needs, with the fix for each line
./scripts/dev.sh check         # lint, types, tests, documentation rules
./scripts/dev.sh serve-demo    # a server to poke at
```

**Checked 22 Dec 2026** on a fresh clone: `doctor` reported no failures and `check` ended "all green" (604 tests, about 3 minutes). `serve-demo` was not run.

## Where the code starts

| Read | For |
| --- | --- |
| `docs/README.md` | the reading order. Start here, the docs are the point |
| `src/kiln/master/arbiter.py` | the main loop: one thread, `selectors`, no asyncio |
| `src/kiln/master/supervisor.py` | starting, watching and replacing workers |
| `src/kiln/worker/executors/` | the same job run by threads, asyncio and subinterpreters |
| `src/kiln/memory/` | the copy-on-write and garbage collection experiments |
| `docs/decisions.md` | why each choice was made |

## The ideas to be able to explain

- **Fork shares memory until someone writes.** Python writes to an object just by using it (reference counts), so "shared" memory slowly gets copied. That was Instagram's problem.
- **Why a master process does almost nothing.** Anything complicated in it can take every worker down.
- **The GIL limits CPU work, not waiting.** Threads and asyncio help with I/O. For computing you need processes, subinterpreters or the free-threaded build.
