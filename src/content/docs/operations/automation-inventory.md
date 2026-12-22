---
title: Automation inventory
description: What runs by itself, and what only happened because an AI agent was asked.
owner: Kar6677thik
sidebar:
  order: 1
---

Two lists: what keeps running if I do nothing, and what stops.

## What actually runs by itself

Everything not in this table happens only when someone does it.

| Automation | Trigger | Where it's defined |
| --- | --- | --- |
| Handbook and portfolio updaters | every 5 minutes | `deploy/updater/` in orbit-cloud ([Catalog apps](/operations/catalog-apps/#automatic-updates-the-updater)) |
| Slate build and deploy | push to slate.lib `main` | slate.lib `.github/workflows/main.yml` ([Deployment → Slate](/operations/deployment/#slate)) |
| Sprawl build and API deploy | Sprawl release, if `SPRAWL_DEPLOY` is `true` | Sprawl `.github/workflows/release.yml` ([Deployment → Sprawl API](/operations/deployment/#sprawl-api)) |

| Backups of every app and of Megatron | daily | orbit-cloud `deploy/backup/`; Slate and DELPHI in their own repos ([Backups](/operations/backups-and-restore/)) |
| Slate restore test | monthly | slate.lib |
| Uptime probes | every minute | `deploy/monitoring/` in orbit-cloud ([Monitoring](/operations/monitoring-and-alerts/)) |
| Dependabot update PRs | weekly or so | each repo; **they wait for me to merge** |

DELPHI looks automatic but isn't: its Deploy workflow is started and approved by hand.

## What only happened when asked

Recorded from the Orbit Cloud agent's own log, 6 Nov 2026. "On demand" means it happened whenever the owner asked, typically several times a week.

| Task | Used to be done by | How often | What breaks if skipped | Now done by | Procedure |
| --- | --- | --- | --- | --- | --- |
| Release a new version of a catalog app (Sprawl MCP): verify attestation, open spec PR, wait for CI, build bundle, check it, mint token, open tunnel, deploy, clean up, acceptance checks | Orbit Cloud agent (owner merged the PR) | about 10 times on 5–6 Nov 2026; on demand | New Sprawl MCP versions never reach production | owner, about 15 minutes each | [Catalog apps → Release](/operations/catalog-apps/#release-a-new-version) |
| Onboard a new app into the catalog (`sprawl-mcp` 5 Nov, `handbook` 6 Nov) | Orbit Cloud agent | on demand | New apps can't be hosted | owner | [Catalog apps → Onboard](/operations/catalog-apps/#onboard-a-new-app) |
| Add a public hostname: tunnel rule, restart, DNS record (`auth` 3 Nov, `canvas-mcp` 5 Nov, `book` 6 Nov) | Orbit Cloud agent | on demand | New sites unreachable | owner | [Catalog apps → Make an app public](/operations/catalog-apps/#make-an-app-public) |
| Write and install the handbook auto-updater, run its first cycle | Orbit Cloud agent | once (6 Nov) | n/a, done; copy it for other apps | owner | [Catalog apps → Updater](/operations/catalog-apps/#automatic-updates-the-updater) |
| Build, install and change Orbit Identity (install 3 Nov, Slate MCP cutover from Auth0, second resource for Sprawl 5 Nov) | Orbit Cloud agent, owner typed sudo | on demand | MCP sign-in changes impossible | owner | [Orbit Identity](/services/orbit-identity/), orbit-cloud `deploy/identity/INSTALL.md` |
| Edit Slate's root-owned templates on Megatron (Slate MCP `Mcp__WebAppUrl`, slate-web intelligence secret, 6 Nov), with backup, live ConfigMap patch and restart | Orbit Cloud agent, owner typed sudo | on demand | Slate config changes silently lost on next deploy | owner | [Deployment → Slate](/operations/deployment/#slate) |
| Fix Orbit's own tooling (e.g. bundle picked the wrong previous spec, PR #8) | Orbit Cloud agent | on demand | Releases refused | owner (developer) | orbit-cloud repo and its tests |
| Merge PRs | Orbit Cloud agent, only for PRs the owner explicitly named (#17 and #18 with permission relayed through another thread, #19 and #20 through the Handbook thread) | rare | none: the owner merges by default | owner | GitHub |
| Coordinate between projects (Orbit, Sprawl, Slate, Handbook): pass digests, contracts and blockers between them | AI agents in separate threads | on demand | Changes that span repos get stuck or half-done | owner: read each repo's PRs and this handbook | TODO: decide where cross-project notes live |
| Health and acceptance checks after every change | Orbit Cloud agent | after every change | Broken releases go unnoticed | owner | [Deployment → Verify](/operations/deployment/#verify-any-app) |
| Hear that a site is down | **nobody**: probes raise an alert in Orbit, but nothing sends it anywhere | continuous | Outages last until I open Orbit | owner; TODO: send alerts to a phone | [Monitoring & alerts](/operations/monitoring-and-alerts/) |
| Rotate credentials | **nobody**: nothing has ever been rotated; deployer tokens expire after 30 minutes by design | TODO | Leaked or long-lived credentials stay valid | TODO | [Rotating credentials](/access/offboarding-and-rotation/) |
| Renew Megatron's Tailscale node key | **nobody** | once, due **2027-03-02** | Megatron drops off the tailnet: no SSH, no Orbit, Sprawl or Identity sign-in, no Slate/Sprawl CI deploys | TODO: owner | [Recurring tasks](/operations/recurring-tasks/) |
| Check that backups run and can be restored | **nobody**, except Slate's monthly self-test | weekly and monthly | A backup that failed months ago is found on the day it's needed | owner | [Backups & restore](/operations/backups-and-restore/#are-the-backups-working) |
| Write and maintain this handbook | Handbook agent with the Orbit Cloud agent | on demand | Docs go stale | page owners | [Writing docs](/start-here/writing-docs/) |

The recurring ones are on the [calendar](/operations/recurring-tasks/).
