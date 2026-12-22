---
title: System overview
description: Every major component, what it does, and how they connect.
owner: Kar6677thik
sidebar:
  order: 1
---

Everything runs on **one machine, Megatron**: a home server running single-node k3s (Kubernetes). There is no cloud compute. Public traffic arrives through a Cloudflare Tunnel; private traffic arrives over the owner's Tailscale network. Images are built by GitHub Actions and stored in GitHub Container Registry (GHCR).

Addresses, ports and routing details are deliberately not shown here; see [Private details](/start-here/private-details/).

## Diagram

```text
            INTERNET                               TAILNET (owner's devices only)
               │                                              │
     Cloudflare edge (TLS)                     Tailscale (TLS via `tailscale serve`)
               │                                              │
     Cloudflare Tunnel (cloudflared                           │
     running on Megatron)                                     │
               │                                              │
┌──────────────┴───────────────── Megatron (k3s) ─────────────┴──────────────┐
│                                                                            │
│  Public:   (root) → Portfolio                                              │
│            delphi. → DELPHI                                                │
│            book.  → Handbook          Private:  Orbit console, Orbit Hub   │
│            lib.   → Slate web                   Orbit Identity sign-in     │
│            mcp.   → Slate MCP                   Sprawl                     │
│            auth.  → Orbit Identity              Slate API                  │
│            canvas-mcp. → Sprawl MCP           Socrates, Hey Ann boards   │
│            socrates-mcp. → Socrates MCP                                     │
│            heyann-mcp. → Hey Ann MCP                                        │
│                                                                            │
│  updaters (every 5 min) ── pull the newest handbook and portfolio images   │
└────────────────────────────────────────────────────────────────────────────┘
        ▲                                ▲
        │ images (by digest)             │ deploys: catalog releases from the owner's laptop,
   GHCR (ghcr.io/kar6677thik/*)          │ CI for Slate, Sprawl and DELPHI, the updaters
        ▲
   GitHub Actions (build, attest, push)
```

Public sites are listed on [DNS, domains & certificates](/infrastructure/dns-domains-certificates/).

## Components

| Component | What it does | Runs on (namespace) | Code | Docs |
| --- | --- | --- | --- | --- |
| Orbit | Private console: read-only view of the cluster, and the app catalog that renders and releases stateless apps | `orbit-system` | orbit-cloud (private repo) | [Orbit](/services/orbit/) |
| Orbit Hub | One MCP connector in front of the apps; exchanges its token for a narrow per-app token at Identity | own namespace | orbit-cloud | [Orbit Hub](/services/orbit-hub/) |
| Orbit Identity | OAuth 2.1 server (replaced Auth0) for the Slate, Sprawl, Socrates and Hey Ann MCPs, and the Hub's token exchange | `identity` | orbit-cloud | [Orbit Identity](/services/orbit-identity/) |
| Catalog apps | Stateless apps released through the Orbit catalog: `handbook`, `portfolio`, `sprawl-mcp` | `app-<name>` | each app's own repo | [Catalog apps](/operations/catalog-apps/) |
| Handbook | This site | `app-handbook` | [handbook](https://github.com/Kar6677thik/handbook) | [Handbook](/services/handbook/) |
| Slate (API, web, MCP) | Markdown library: API, Next.js web UI, MCP server | `slate`, `slate-web`, `slate-mcp` | [slate.lib](https://github.com/Kar6677thik/slate.lib) | [Slate](/services/slate/) |
| Sprawl (API, MCP) | Infinite canvas and its MCP server | `sprawl`, `app-sprawl-mcp` | [Sprawl](https://github.com/Kar6677thik/Sprawl) | [Sprawl](/services/sprawl/) |
| Socrates | Spaced-repetition quiz with an MCP server | `socrates` | [socrates](https://github.com/Kar6677thik/socrates) | [Socrates](/services/socrates/) |
| Hey Ann | Kanban board run through MCP | `heyann` | [Hey_Ann](https://github.com/Kar6677thik/Hey_Ann) | [Hey Ann](/services/hey-ann/) |
| AnythingTCG | Trading-card game server and its Postgres (in progress) | `anythingtcg` | private repo | [AnythingTCG](/services/anythingtcg/) |
| Portfolio | My public site | `app-portfolio` | [karthiksurkanti.in](https://github.com/Kar6677thik/karthiksurkanti.in) | [Portfolio](/services/portfolio/) |
| DELPHI | Fraud decision engine: API, web and its PostgreSQL | its own namespace | [DELPHI](https://github.com/Kar6677thik/DELPHI) | [DELPHI](/projects/delphi/) |
| k3s system | DNS, storage, metrics | `kube-system` | k3s defaults | [Inventory](/infrastructure/inventory/) |

## External dependencies

| Service | Used for | What breaks without it | Account details |
| --- | --- | --- | --- |
| Cloudflare | DNS for `karthiksurkanti.in`, TLS and the tunnel for every public site | Every public site | [Accounts](/infrastructure/inventory/#accounts) |
| Tailscale | Private network: admin access, private apps, CI deploys for Slate and Sprawl | All admin access and every private app | [Accounts](/infrastructure/inventory/#accounts) |
| GitHub | Code, Actions (builds), GHCR (images) | No new builds or deploys; running apps keep running | [Accounts](/infrastructure/inventory/#accounts) |
| Google Drive | Owner's copy of Orbit credentials and Identity keys | Recovery of those credentials | [Secrets management](/access/secrets-management/) |
| Home internet and power | Everything | Everything | n/a |

## Known weak spots (reliability)

- **One machine.** Any hardware fault on Megatron takes down every app.
- **Restores are mostly untested.** Every app is backed up off the machine, but only Slate's restore is tested automatically. See [Backups & restore](/operations/backups-and-restore/#test-a-restore).
- **No notifications.** Every public site is probed and outages show in Orbit, but nobody is told. See [Monitoring & alerts](/operations/monitoring-and-alerts/).
- **Dated expiries** (the domain, Tailscale device key, Kubernetes API certificate). See [Recurring tasks](/operations/recurring-tasks/#dated-deadlines).
- **Config that isn't in git:** Slate's deploy templates and the tunnel config live on the box and in its backup.

Security gaps are tracked in the owner's private notes, not here.
