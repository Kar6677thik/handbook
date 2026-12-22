---
title: If something is broken
description: The page to open first when something is down.
owner: Kar6677thik
sidebar:
  order: 3
---

## 1. Is it really broken?

- Run the [manual health check](/operations/monitoring-and-alerts/#the-manual-health-check). It tests every public site in one go.
- Check you can reach Megatron: `ssh $MEGATRON 'echo ok'`.
- Check the providers: [Cloudflare](https://www.cloudflarestatus.com), [Tailscale](https://status.tailscale.com), [GitHub](https://www.githubstatus.com). If one of them is down, wait.

## 2. Did something just change?

A deploy, a config edit, a new tunnel rule? **Undo it first and investigate afterwards:** [Rollback summary](/operations/deployment/#rollback-summary).

## 3. Follow the matching runbook

| What you see | Open |
| --- | --- |
| A `karthiksurkanti.in` site shows an error | [A public site is down](/runbooks/public-site-down/) |
| SSH times out, or no private app loads | [Can't reach Megatron](/runbooks/megatron-unreachable/) |
| One app is erroring, restarting or slow | [Service is down](/runbooks/service-is-down/) |
| A release is refused, or the handbook or portfolio stopped updating | [A catalog release is refused or fails](/runbooks/catalog-release-problems/) |
| Claude or ChatGPT can't use a connector | [Orbit Identity](/services/orbit-identity/), then that app's page |
| Data is missing or corrupted | **Stop the app before anything overwrites it**, then [Backups & restore](/operations/backups-and-restore/) |
| The machine is dead | [Disaster recovery](/operations/disaster-recovery/) |

## 4. Afterwards

Write down what you saw, what fixed it and what would have made it quicker, in the runbook you used. If no runbook fitted, copy `templates/runbook.md` and add one.
