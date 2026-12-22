---
title: Disaster recovery
description: Rebuilding when Megatron dies, a laptop is lost, or an account is locked.
owner: Kar6677thik
sidebar:
  order: 6
---

:::caution
The Megatron procedure is written from the install guides and backup configuration. **It has never been rehearsed end to end.** Expect gaps, and fix this page as you find them.
:::

## Before you need this

Three things can't be recovered from anywhere else. Check that each is in the password manager:

- [ ] the encryption password for the backups. **Without it, no backup can be opened**
- [ ] the login for the backup storage
- [ ] logins and recovery codes for GitHub, Cloudflare, Tailscale and the domain registrar

Keep an offline copy of this site too: `npm run build`, then copy `dist/` to a USB stick and open it with `npx serve dist`.

## Megatron is dead

Aim for the notes first. Everything else can wait.

1. **Read the notes without a server.** Slate's notes are Markdown. Restore Slate's newest backup onto a laptop and open the files ([how](/operations/backups-and-restore/#restore)). That takes the pressure off.
2. **Get a machine** with a fresh Linux install. Join it to Tailscale under the old machine's name, after removing the old one from the admin console.
3. **Restore the node backup into an empty folder.** It holds the cluster's state, the Secrets, the tunnel configuration and the deploy scripts. Look before copying anything into place.
4. **Install k3s**, the same version as before, using the restored cluster state. With it, every workload and Secret comes back as it was.
   - *If that fails:* start with an empty cluster and reinstall in this order: Orbit Identity and Orbit (guides in orbit-cloud `deploy/`), each catalog app, then Slate, Sprawl, Socrates and Hey Ann from their own pages.
5. **Restore each app's data** while that app is scaled to zero. The volumes are not part of the node backup.
6. **Bring back the routes:** the tunnel from its restored configuration, then the private addresses from the restored export.
7. **Import the images that aren't pulled automatically:** Orbit, Orbit Identity, Socrates and Hey Ann.
8. **Check** with the [manual health check](/operations/monitoring-and-alerts/#the-manual-health-check), then confirm that new backups are being made.

## The laptop is lost

1. In the Tailscale admin console, remove the device. In GitHub, revoke its sessions, keys and tokens.
2. Remove its SSH key from Megatron.
3. [Set up a new laptop](/projects/set-up-a-laptop/).
4. Unpushed work is gone. The [cheat sheet](/reference/commands/#git) has a command that lists it; run it now and then.

## An account is locked

| Account | Still works | Stops | Do |
| --- | --- | --- | --- |
| GitHub | everything already running | builds, releases, new image pulls | use recovery codes. Any clone can be pushed to another host |
| Cloudflare | private apps | every public site | recover the account; or point the domain's nameservers elsewhere from the registrar |
| Tailscale | public sites | SSH and private apps | work at Megatron's keyboard |
| Domain registrar | everything, until the domain expires | renewal | recover it well before the [expiry date](/operations/recurring-tasks/#dated-deadlines) |

## Drills

Once a year, restore the node backup into a virtual machine and follow the steps above.

| Date | Scenario | What went wrong | Fixed |
| --- | --- | --- | --- |
| none yet | | | |
