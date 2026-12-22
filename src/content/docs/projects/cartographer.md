---
title: Cartographer
description: A tool that maps an unfamiliar Python repository. The specification is complete; the features aren't started.
owner: Kar6677thik
repo: Kar6677thik/Cartographer
repoCommit: b282def
commandsRun: 2026-12-22
sidebar:
  order: 21
---

Cartographer will point at someone else's Python code and report its import cycles, slow start-up, risky patterns, typing gaps and CI security problems. Like Kiln, it exists to learn by rebuilding tools that real companies needed.

**Code:** [Kar6677thik/Cartographer](https://github.com/Kar6677thik/Cartographer) · **Stack:** Python, uv

## Pick it up

- **Where I left off:** M0 is merged: the project skeleton, CI, a `cartographer` command that does nothing useful yet, and the first concept notes. The README still says M0 hasn't started.
- **Next: [C1, the import graph](https://github.com/Kar6677thik/Cartographer/blob/main/docs/spec/milestones/C1-import-graph.md).** Later milestones build on it, and the order through C8 is in the [roadmap](https://github.com/Kar6677thik/Cartographer/blob/main/docs/spec/07-roadmap.md).
- Read [`docs/spec/04-documentation-standard.md`](https://github.com/Kar6677thik/Cartographer/blob/main/docs/spec/04-documentation-standard.md) first: every milestone needs a prediction before and a write-up after, and tests enforce the docs.

## Run and test it

```sh
uv run python scripts/dev.py all      # lint, format, types, docs, tests
uv run cartographer --help
```

**Checked 22 Dec 2026** on a fresh clone: all five steps passed.

## Where the code starts

| Read | For |
| --- | --- |
| `docs/spec/00-overview.md` | what it should become, and why |
| `docs/spec/02-architecture.md` | the intended shape, before writing C1 |
| `src/cartographer/cli/main.py` | the command line |
| `src/cartographer/api.py` | the public Python interface |
| `scripts/dev.py` | every check, in one script |
