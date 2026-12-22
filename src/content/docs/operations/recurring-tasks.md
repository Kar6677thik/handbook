---
title: Recurring tasks
description: The maintenance calendar. Everything that must be done on a schedule, and who does it.
owner: Kar6677thik
sidebar:
  order: 2
---

Everything that breaks quietly if nobody does it. Put these in a calendar with reminders; this page says how.

## Dated deadlines

These break things on a fixed date if nobody acts.

| What expires | When | What breaks | How to renew |
| --- | --- | --- | --- |
| Megatron's Tailscale node key | **2027-03-02** 13:43 UTC | Megatron drops off the tailnet: no SSH, no Orbit, no Sprawl or Identity sign-in, Slate and Sprawl CI can't deploy | Tailscale admin console → Machines → megatron: renew, or disable key expiry |
| Kubernetes API certificate on Megatron | **2027-10-23** | `kubectl`, CI deploys and catalog releases fail TLS | restart k3s in the months before; it renews certificates near expiry (check the k3s docs for the window) |
| Domain `karthiksurkanti.in` | **2027-02-02** | every public site, at once | Hostinger: turn on auto-renew and check the card on file. TODO: confirm auto-renew |

## Calendar

| Task | How often | Next due | Owner | How |
| --- | --- | --- | --- | --- |
| Glance at Orbit's alerts, or run the manual health check | Every few days; nothing notifies you | | Kar6677thik | [Monitoring & alerts](/operations/monitoring-and-alerts/#the-manual-health-check) |
| Check the backups ran | Weekly | TODO | Kar6677thik | [Backups & restore](/operations/backups-and-restore/#are-the-backups-working) |
| Check Megatron's disk space (`df -h`) | Weekly | TODO | Kar6677thik | [Monitoring & alerts](/operations/monitoring-and-alerts/) |
| Test one app's restore | Monthly | TODO: none done yet | Kar6677thik | [Backups & restore](/operations/backups-and-restore/#test-a-restore) |
| Review stale docs (`npm run audit -- --repos`) | Monthly | TODO | Kar6677thik | [Writing docs](/start-here/writing-docs/) |
| Review access: SSH keys, Tailscale devices, RBAC bindings | Quarterly | TODO | Kar6677thik | [Access inventory](/access/access-inventory/#access-review) |
| Rotate long-lived credentials (`KUBE_DEPLOYER_TOKEN` in Sprawl, Slate CI SSH key, Tailscale OAuth client, `PACKAGE_TOKEN`) | TODO: yearly? | TODO | Kar6677thik | [Rotating credentials](/access/offboarding-and-rotation/) |
| Check domain and certificate expiry | Monthly | TODO | Kar6677thik | [DNS, domains & certificates](/infrastructure/dns-domains-certificates/) |
| Apply OS updates on Megatron (`sudo apt upgrade`), then reboot and check every app comes back | TODO: monthly? | TODO | Kar6677thik | [Monitoring & alerts](/operations/monitoring-and-alerts/#the-manual-health-check) |
| Review bills (Cloudflare, Tailscale, GitHub, registrar) | Monthly | TODO | Kar6677thik | [Accounts](/infrastructure/inventory/#accounts) |
| Disaster recovery drill | Yearly | TODO | Kar6677thik | [Disaster recovery](/operations/disaster-recovery/) |
