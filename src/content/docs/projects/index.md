---
title: Projects
description: Everything I've built, where I left it, and how to get back in.
owner: Kar6677thik
sidebar:
  order: 0
  label: All projects
---

Each page answers the questions I have after months away: what is this, where did I stop, how do I run it, how do I know it still works, and which file do I open first.

New laptop? Start with [Set up a laptop](/projects/set-up-a-laptop/). Remember solving a problem but not where? [Where did I solve that?](/projects/where-did-i-solve-that/)

## Unfinished: pick one up

| Project | What it is | Next step |
| --- | --- | --- |
| [Pitfall](/projects/pitfall/) | On-call simulator and system design practice | In active development |
| [Kiln](/projects/kiln/) | Job server for learning Python internals | Push and review K5, then build K6 |
| [Faultline](/projects/faultline/) | Breaks backends and checks the database | Finish M4: calibration and CI |
| [Cartographer](/projects/cartographer/) | Maps unfamiliar Python code | Build C1, the import graph |
| [ReplayOps](/projects/replayops/) | Recovers failed automations | Merge M0-T02 |
| [ARIA](/projects/aria/) | Inventory co-pilot over SAP exports | Write the four empty services |

## Finished

| Project | What it is | Stack | Runs on |
| --- | --- | --- | --- |
| [DELPHI](/projects/delphi/) | Fraud decisions that ask the most useful question. **Live** | Python, React | Windows, Docker |
| [Cachet](/projects/cachet/) | Cache-aware load balancer for LLM servers | Python | WSL |
| [Sift](/projects/sift/) | Neural product search | Python | WSL, GPU for training |
| [Trigrep](/projects/trigrep/) | Indexed regex search | Python | WSL |
| [Flux](/projects/flux/) | API gateway and rate limiter | .NET, Redis | Docker |
| [ThreatLock](/projects/threatlock/) | Revokes stolen sessions | .NET, React | Docker |
| [NoiseCut](/projects/noisecut/) | Alerts without the noise | .NET, Kafka | Docker |
| [CounterShift](/projects/countershift/) | Live database migration | .NET, PostgreSQL, Redis | Docker |
| [ConfidenceOS](/projects/confidenceos/) | Which sensors to trust in a control room | Python, React | Windows |

## Running on my server

These have operating pages under [Services](/services/): [Slate](/services/slate/), [Sprawl](/services/sprawl/), [Socrates](/services/socrates/), [Hey Ann](/services/hey-ann/), [Orbit](/services/orbit/), [Orbit Identity](/services/orbit-identity/), [Orbit Hub](/services/orbit-hub/), [AnythingTCG](/services/anythingtcg/), my [portfolio](/services/portfolio/) and [this handbook](/services/handbook/).

## Older work, not maintained

No pages here; the repositories speak for themselves.

| Repository | What it is |
| --- | --- |
| [Veritas](https://github.com/Kar6677thik/Veritas) | AI agents that review a scientific paper before submission |
| [Cloud-Privacy-Multi-Agent](https://github.com/Kar6677thik/Cloud-Privacy-Multi-Agent) | Clustering on encrypted data |
| [CCPD-Intelligent-Fraud-Detection-Learning-Agent](https://github.com/Kar6677thik/CCPD-Intelligent-Fraud-Detection-Learning-Agent) | Card fraud detection with a dashboard |
| [Credit-Card-Fraud-Detection-ML](https://github.com/Kar6677thik/Credit-Card-Fraud-Detection-ML) | An earlier take on the same problem |
| [UniNet](https://github.com/Kar6677thik/UniNet) | Private social network for a university, in Java |
| [Hate_Classification](https://github.com/Kar6677thik/Hate_Classification) | Hate speech detection on tweets |
| [AI_Bug_Detection_Fixing](https://github.com/Kar6677thik/AI_Bug_Detection_Fixing) | Finds bugs in code with a local model |

`overdrive`, `CrezDB` and `CrezLang` exist on GitHub but have no code pushed yet.

## Keep this true

Each page records the commit it was written against. This lists the projects that have moved on since:

```sh
npm run audit -- --repos
```

To add a project, copy `templates/project.md`.
