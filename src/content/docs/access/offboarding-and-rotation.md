---
title: Rotating credentials
description: How to replace a credential, on schedule or because it leaked, and how to retire an integration.
owner: Kar6677thik
sidebar:
  order: 3
---

Exact names and locations are in the private notes. The kinds of credential are listed in [Secrets management](/access/secrets-management/).

## The safe order

1. **Create** the new one. Don't touch the old one yet.
2. **Put it everywhere it's used,** and restart what reads it. Apps don't notice a changed Secret until they restart.
3. **Test** that the thing works with the new one.
4. **Revoke** the old one, and test again.

If it **leaked**, reverse that: revoke first and accept the outage. Then check the provider's logs for use you don't recognise. A secret pushed to a public repository has leaked, even if the commit was removed a minute later.

## What each one breaks

| Credential | How to replace it | What to test |
| --- | --- | --- |
| Slate's deploy key | new key pair; public half on Megatron, private half in the slate.lib repo secrets | re-run Slate's last workflow |
| Sprawl's deploy token | mint a new one on Megatron, replace the GitHub environment secret | next Sprawl release |
| Tailscale client used by Slate's CI | Tailscale admin console, then the slate.lib repo secrets | re-run Slate's last workflow |
| Token that publishes Orbit's images | GitHub settings, then the orbit-cloud repo secret | run Orbit's publish workflow |
| Orbit and Identity password or authenticator | orbit-cloud `deploy/INSTALL.md` and `deploy/identity/INSTALL.md` | sign in to both |
| Orbit Identity's signing keys | the same guide. Every AI app must sign in again | connect Claude to one app |
| DELPHI's deploy credentials | the DELPHI repository's deployment document | run its Deploy workflow |
| Backup storage key | the provider's console, then every place that ships a backup | run one backup by hand |
| Backup **encryption password** | add the new one with `restic key add` **before** removing the old. Losing it loses every backup | `restic snapshots` with the new one |

Catalog release tokens expire on their own after 30 minutes and never need rotating.

| Date | Credential | Why |
| --- | --- | --- |
| none recorded yet | | |

## Retiring an integration or a device

- [ ] Revoke its token or key at the provider.
- [ ] Remove its GitHub App, webhooks and repository secrets.
- [ ] For an AI app, revoke it in [Orbit Identity](/services/orbit-identity/).
- [ ] For a device, remove it from Tailscale and remove its SSH key from Megatron.
- [ ] If it did a regular job, put that job in [Recurring tasks](/operations/recurring-tasks/).
