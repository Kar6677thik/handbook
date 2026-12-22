---
title: Sift
description: Two-stage neural product search over 482,105 Amazon products, with every claim significance-tested. Finished.
owner: Kar6677thik
repo: Kar6677thik/sift
repoCommit: adfb3b8
commandsRun: 2026-12-22
sidebar:
  order: 12
---

Sift answers a product query the way real search engines do: a cheap first stage pulls a few hundred candidates out of 482,105 products, then an expensive model reranks the best 50. The point is measuring which engineering choices matter.

**Code:** [Kar6677thik/sift](https://github.com/Kar6677thik/sift) · **Stack:** Python 3.12, PyTorch, FAISS, BM25, FastAPI

## Pick it up

- **State:** milestones M0 to M6 done, with a search page at `/`. Only Dependabot PRs are open.
- **If you continue**, in order of payoff: add admission control (at 100 requests a second the service collapses because nothing sheds load; [Cachet](/projects/cachet/) already has the pattern), then serve item text cut to 48 words (2.77× faster, no significant loss).

## Run it

In WSL or Linux, with uv **0.13.7** exactly (other versions refuse) and make:

```sh
make setup
make up        # http://localhost:8000, a 40-item demo catalogue, no downloads
```

```sh
curl 'localhost:8000/search?q=coffee%20mug&k=3&hybrid=true'
```

The full catalogue needs the ESCI dataset and a GPU to embed it; the steps are in the [README](https://github.com/Kar6677thik/sift#run-the-full-stack).

## Test it

```sh
make check       # lint, types, tests
make reproduce   # rebuild every table and plot from the raw results in the repo
```

**Checked 22 Dec 2026** on a fresh clone: `make setup` and `make check` passed (146 tests, 99.7% coverage). `make up` and `make reproduce` were not run.

## Where the code starts

| Read | For |
| --- | --- |
| `src/sift/application/search.py` | one query end to end, with a deadline and a fallback per stage |
| `src/sift/domain/` | fusion, metrics, negative sampling, statistics. No I/O |
| `src/sift/serving/engine.py` | the reranker: micro-batching and length buckets |
| `src/sift/bootstrap.py` | the only place parts are wired together |

## The ideas to be able to explain

- **Two towers against a cross-encoder.** Two towers embed query and item separately, so items are computed once, offline. A cross-encoder reads both together: better, but far too slow for every product.
- **Hybrid wins** because keyword and embedding search fail on different queries. Reciprocal rank fusion merges them by position, so their scores needn't be comparable.
- **Hard negatives can hurt.** Items BM25 ranks highly are often unlabelled *correct* answers. Training against them made the model worse than random negatives did.

## Numbers

T4 GPU, paired tests, corrected for multiple comparisons ([README](https://github.com/Kar6677thik/sift#4-results)):

| | Result |
| --- | --- |
| Hybrid over dense retrieval alone | NDCG (top 10) 0.3361 → **0.3582**, significant |
| Full reranker serving stack against naive | **4.17×** throughput, quality unchanged |
| Cutting items to 48 words | **2.77×** faster, no significant loss |
| Full `/search` at 10 requests a second | p99 568.9 ms |
