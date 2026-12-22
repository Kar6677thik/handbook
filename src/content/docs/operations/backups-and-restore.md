---
title: Backups & restore
description: What is backed up, how to check it's working, and how to get data back.
owner: Kar6677thik
sidebar:
  order: 5
---

Every app that keeps data is backed up every day to encrypted storage away from Megatron. Where that is, its credentials and its timing are in the private notes.

:::note
This page was written from the backup configuration in the repositories, not from a look at the live jobs. Run [the check below](#are-the-backups-working) before relying on it.
:::

## What is backed up

| Data | How the copy is made |
| --- | --- |
| Slate: notes, attachments and database | its own job, which briefly stops Slate so the copy is consistent |
| Sprawl, Socrates, Hey Ann, Orbit Identity | the app writes and checks a copy, then a job ships it |
| AnythingTCG | a database dump, then a job ships it |
| DELPHI | its own nightly dump, then a job ships it |
| Megatron itself: cluster state and Secrets, tunnel configuration, deploy scripts | a job on the machine |
| Code, this handbook, app definitions | git, in every clone |
| Images | GitHub's registry |

Each repository keeps 7 daily, 4 weekly and 6 monthly snapshots, and checks itself after every run. A job refuses to ship a copy that is old or failed its check, so a broken app shows up as a **failed job**, not as a bad backup.

**The encryption password is in the owner's password manager.** Without it nothing can be restored.

## Are the backups working?

Weekly, on Megatron:

```sh
kubectl get cronjobs -A                                  # LAST SCHEDULE under a day, nothing suspended
kubectl get jobs -A | grep -iE 'backup|restore|NAME'     # each one Complete
systemctl list-timers --all | grep -i backup             # the machine's own backup
```

If one failed, read it with `kubectl -n <namespace> logs job/<job>`. "Stale" means the app didn't make its copy, so look at the app and not the backup job.

## Restore

The rules are the same for every app:

1. **Stop the app first**, so nothing overwrites what's left: `kubectl -n <namespace> scale deploy/<name> --replicas=0`.
2. **Never restore on top of live data.** Restore into an empty folder and look at it.
3. **Keep the damaged data.** Move it aside; don't delete it until a week has passed.
4. Put the good copy in place, scale back to one, and open the newest item you remember.

Backups are made with [restic](https://restic.readthedocs.io). With the repository's address and password from the private notes set in the environment:

```sh
restic snapshots                                  # pick one
restic restore <snapshot> --target ./restored     # an empty folder
```

| App | Its own procedure |
| --- | --- |
| Slate | slate.lib [`docs/OPERATIONS.md`](https://github.com/Kar6677thik/slate.lib/blob/main/docs/OPERATIONS.md), "Backup and restore" |
| Sprawl | a restore Job that keeps the current database: [Sprawl](/services/sprawl/#backups-and-restore) |
| Socrates | [Socrates](/services/socrates/#backups-and-restore) |
| Hey Ann | [Hey Ann](/services/hey-ann/#backups-and-restore) |
| AnythingTCG | restore the database **and** assets from the same day, with the build from that day |
| Orbit Identity | stop it, replace its database with the restored copy, start it. AI apps may need to sign in again |
| Everything at once | [Disaster recovery](/operations/disaster-recovery/) |

## Test a restore

An untested backup is a guess. Slate tests itself: a monthly job restores the newest copy and fails if it's old or unreadable. The others need a person. Take one app a month:

1. Restore its newest snapshot to an empty folder on a laptop.
2. For a database file, run `sqlite3 <file> 'PRAGMA integrity_check;'` and expect `ok`.
3. Look for something you created this week.
4. Delete the copy, and write it down here.

| Date | App | Took | Result |
| --- | --- | --- | --- |
| none recorded yet | | | |
