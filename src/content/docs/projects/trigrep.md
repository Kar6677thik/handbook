---
title: Trigrep
description: An index that makes regex search over big repositories faster, proven to give ripgrep's exact output. Finished.
owner: Kar6677thik
repo: Kar6677thik/trigrep
repoCommit: cd8d2c4
commandsRun: 2026-12-22
sidebar:
  order: 13
---

Trigrep builds an index over a fixed git commit so a regex search only has to read files that could match. ripgrep then searches those files, so the output is ripgrep's, byte for byte. It's modelled on Cursor's post about regex search for coding agents.

**Code:** [Kar6677thik/trigrep](https://github.com/Kar6677thik/trigrep) · **Stack:** Python standard library only at run time, plus a pinned ripgrep

## Pick it up

- **State:** all four milestones done. Only Dependabot PRs are open.
- **If you continue:** build a persistent query process. Starting Python costs about 175 ms per query, which is why plain ripgrep wins on smaller repositories.

## Run it

In WSL or Linux, with uv and git:

```sh
make setup                   # also fetches the pinned ripgrep
make corpora                 # CPython and Kubernetes sources
make index CORPUS=cpython    # add BACKEND=sparse for the other index
uv run trigrep search --index indexes/cpython -F 'PyErr_SetString'
```

## Test it

```sh
make check                   # lint, types, tests
```

**Checked 22 Dec 2026** on a fresh clone: `make setup` and `make check` passed (920 tests, about 3 minutes). The indexes and benchmarks were not rebuilt.

## Where the code starts

| Read | For |
| --- | --- |
| `src/trigrep/domain/planner.py` | turning a regex into index lookups, or deciding it can't |
| `src/trigrep/domain/grams/` | the two index types: trigrams and sparse n-grams |
| `src/trigrep/domain/postings.py` | the compressed file lists |
| `src/trigrep/application/search.py` | plan, look up, hand the candidates to ripgrep |
| [`docs/soundness.md`](https://github.com/Kar6677thik/trigrep/blob/main/docs/soundness.md) | why the index can never hide a real match |

## The ideas to be able to explain

- **Trigram index:** a file containing `error` must contain `err`, `rro` and `ror`. Intersect the file lists for those and only the survivors need reading.
- **False positives are fine, false negatives aren't.** The index only narrows. When the planner is unsure, it scans everything.
- **More selective isn't faster.** Sparse n-grams read a third of the postings but gained almost nothing end to end, because start-up and verification dominate.

## Numbers

| | ripgrep | trigrep |
| --- | --- | --- |
| Kubernetes (236 MB), cold disk cache, median | 600 ms | **112 ms** |
| CPython (104 MB), warm cache | **faster on all 240 queries** | about 3.7× slower |
| Output mismatches across 16 gates | | **0** |

The cold run is one repetition on a shared machine, so treat it as descriptive.

**The story worth telling:** the first final measurements were wrong, because Python's `wait(timeout=…)` polls in steps of up to 50 ms and rounded every sample up. I found it, fixed it, and measured everything again.
