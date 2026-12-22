---
title: Architecture decisions
description: Why things are the way they are, and where each project records its choices.
owner: Kar6677thik
sidebar:
  order: 0
  label: All decisions
---

When something will one day make me ask "why on earth is it like this?", the answer belongs in a decision record.

## For my server

| Decision | Why | Recorded in |
| --- | --- | --- |
| [Documentation is Markdown in git](/architecture/decisions/0001-docs-as-markdown/) | readable even when the site is down | here |
| One k3s node, no high availability | one machine can't be highly available, so don't pretend | orbit-cloud `docs/03-technology-decisions.md` |
| Git holds what should be running | a rebuild shouldn't depend on memory | the same |
| Orbit can look at the cluster but barely change it | a console bug can't break the apps | the same |
| My own sign-in server instead of Auth0 | one owner, several MCP servers, no outside dependency | orbit-cloud `docs/16-orbit-identity-plan.md` |
| One Hub in front of every MCP server | one connector to set up in each AI app | orbit-cloud `docs/17-orbit-hub.md` |

## In each project

| Project | Records | Start with |
| --- | --- | --- |
| [DELPHI](https://github.com/Kar6677thik/DELPHI/tree/main/docs/adr) | 18 | [the LLM never decides](https://github.com/Kar6677thik/DELPHI/blob/main/docs/adr/0004-bayesian-core-llm-never-decides.md) |
| [NoiseCut](https://github.com/Kar6677thik/noisecut/tree/main/docs/adr) | 16 | [effectively once, through idempotency](https://github.com/Kar6677thik/noisecut/blob/main/docs/adr/0006-effectively-once-via-idempotency.md) |
| [CounterShift](https://github.com/Kar6677thik/CounterShift/tree/main/docs/adr) | 15 | [dual-write semantics](https://github.com/Kar6677thik/CounterShift/blob/main/docs/adr/0009-dual-write-semantics.md) |
| [Flux](https://github.com/Kar6677thik/Flux/tree/main/docs/adr) | 11 | [failure policy per route](https://github.com/Kar6677thik/Flux/blob/main/docs/adr/0005-per-route-failure-policy.md) |
| [ThreatLock](https://github.com/Kar6677thik/ThreatLock/tree/main/docs/adr) | 9 | [two queues on purpose](https://github.com/Kar6677thik/ThreatLock/blob/main/docs/adr/0003-event-transport-redis-streams-and-postgres-jobs.md) |
| [Sift](https://github.com/Kar6677thik/sift/tree/main/docs/adr) | 7 | [how improvements are judged](https://github.com/Kar6677thik/sift/blob/main/docs/adr/0003-evaluation-protocol.md) |
| [Cachet](https://github.com/Kar6677thik/cachet/tree/main/docs/adr) | 6 | [testing on Kaggle's GPUs](https://github.com/Kar6677thik/cachet/blob/main/docs/adr/0005-kaggle-gpu-testbed.md) |
| [Trigrep](https://github.com/Kar6677thik/trigrep/tree/main/docs/adr) | 6 | [the index format](https://github.com/Kar6677thik/trigrep/blob/main/docs/adr/0004-index-format.md) |
| [Kiln](https://github.com/Kar6677thik/Kiln/blob/main/docs/decisions.md) | one file | [`docs/decisions.md`](https://github.com/Kar6677thik/Kiln/blob/main/docs/decisions.md) |

Looking for a problem rather than a project? [Where did I solve that?](/projects/where-did-i-solve-that/)

## Add one

Copy `templates/decision.md` into this folder as `NNNN-short-title.md`. One page is plenty. Never delete an old one; mark it `Superseded by NNNN`.
