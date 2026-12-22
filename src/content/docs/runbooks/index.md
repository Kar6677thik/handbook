---
title: Runbooks
description: Step-by-step procedures for specific problems.
owner: Kar6677thik
sidebar:
  order: 0
  label: All runbooks
---

Not sure which one? Start with [If something is broken](/start-here/if-something-is-broken/).

| Runbook | Use when |
| --- | --- |
| [A public site is down](/runbooks/public-site-down/) | A `karthiksurkanti.in` site shows an error or won't load |
| [Can't reach Megatron](/runbooks/megatron-unreachable/) | SSH times out, or every private app is unreachable |
| [Service is down](/runbooks/service-is-down/) | One app is erroring, restarting or slow |
| [A catalog release is refused or fails](/runbooks/catalog-release-problems/) | `deploy-app.ps1` refuses or fails, or the handbook or portfolio stops updating |
| [Restore from backup](/operations/backups-and-restore/#restore) | Data is lost or corrupted |
| [Disaster recovery](/operations/disaster-recovery/) | Megatron, or a whole account, is gone |

## How to write one

Copy `templates/runbook.md`. Start from the **symptom** as it appears on screen, not the cause. Give exact commands and say what good output looks like. Write it for someone tired. After using one, fix whatever slowed you down.
