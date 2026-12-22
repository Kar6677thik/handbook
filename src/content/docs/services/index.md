---
title: Service catalog
description: Everything running on my server, and how much it matters if it stops.
owner: Kar6677thik
sidebar:
  order: 0
  label: Catalog
---

These pages are for operating what's running. For the projects that aren't hosted, see [Projects](/projects/).

| Service | What it does | Criticality | Owner | Page |
| --- | --- | --- | --- | --- |
| Orbit | Private cluster console and the app catalog | Low (nothing depends on it at runtime) | Kar6677thik | [Orbit](/services/orbit/) |
| Orbit Hub | One MCP connector in front of Slate, Sprawl, Socrates and Hey Ann, with cross-app prompts | Medium (the per-app connectors still work) | Kar6677thik | [Orbit Hub](/services/orbit-hub/) |
| Orbit Identity | OAuth server for the Slate, Sprawl, Socrates and Hey Ann MCPs, and for the Hub | High (AI apps lose access to every MCP) | Kar6677thik | [Orbit Identity](/services/orbit-identity/) |
| Handbook | This site: the engineering handbook | Low | Kar6677thik | [Handbook](/services/handbook/) |
| Slate (API, web, MCP) | Markdown library | High (my notes) | Kar6677thik | [Slate](/services/slate/) |
| Sprawl (API, MCP) | Infinite canvas | Medium | Kar6677thik | [Sprawl](/services/sprawl/) |
| Socrates | Spaced-repetition quiz | Medium | Kar6677thik | [Socrates](/services/socrates/) |
| Hey Ann | Kanban board run by Claude | Medium | Kar6677thik | [Hey Ann](/services/hey-ann/) |
| DELPHI | Fraud decision engine, public behind a login | Low, except before a demo | Kar6677thik | [DELPHI](/projects/delphi/) |
| Portfolio | My public site and resume | Medium when applying for jobs | Kar6677thik | [Portfolio](/services/portfolio/) |
| AnythingTCG | Trading-card game server (in progress) | Low | Kar6677thik | [AnythingTCG](/services/anythingtcg/) |

**Criticality levels**

- **High:** I can't reach my notes or my tools. Fix it now.
- **Medium:** something I use often is missing. Fix it today.
- **Low:** fix it when convenient.

To add one, copy `templates/service.md`.
