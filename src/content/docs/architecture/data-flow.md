---
title: Data flow
description: Where my data lives, and how it moves between the apps.
owner: Kar6677thik
sidebar:
  order: 2
---

## Where data lives

All of it is on Megatron, and all of it is [backed up](/operations/backups-and-restore/) off the machine.

| App | Holds | Stored as | If lost |
| --- | --- | --- | --- |
| [Slate](/services/slate/) | notes, attachments, comments | files and PostgreSQL | **my notes** |
| [Sprawl](/services/sprawl/) | canvases and cards | one database file on a volume | my maps of each topic |
| [Socrates](/services/socrates/) | questions, answers, review history, media | one database file and a media folder | my study history |
| [Hey Ann](/services/hey-ann/) | cards, score, wallet | one database file | my to-do list |
| [Orbit Identity](/services/orbit-identity/) | linked apps, consents, audit log | one database file | every AI app must sign in again |
| [AnythingTCG](/services/anythingtcg/) | accounts, cards, openings | PostgreSQL and an assets volume | the community's collection |
| [DELPHI](/projects/delphi/) | synthetic cases and models | PostgreSQL | nothing real; it can be seeded again |

Orbit, Orbit Hub, the MCP servers for Slate and Sprawl, the portfolio and this handbook keep no data.

## Claude opens a note

1. Claude calls [Orbit Hub](/services/orbit-hub/) with a token from Orbit Identity.
2. The Hub swaps that token at Identity for a short-lived one that works for a single app, with fewer permissions.
3. The Hub calls that app's MCP server and passes the answer back unchanged.

**If it breaks:** a 401 everywhere means Identity. One app failing means that app. Everything failing only through the Hub means the Hub; the per-app connectors still work.

## Studying earns points

1. I answer questions in Socrates.
2. Socrates tells Hey Ann, which adds the reward to the score and wallet.

**If it breaks:** the answers are safe in Socrates; only the reward is late. The contract is in `docs/REWARDS.md` in both repositories.

## A page of this handbook goes live

1. A push to `main` makes GitHub Actions build and sign an image.
2. Within five minutes the updater on Megatron notices the new image and deploys it.
3. If the new version isn't healthy, the updater puts the old one back.

The [portfolio](/services/portfolio/) works the same way.

## Personal data

I'm the only user of everything except AnythingTCG, whose players have accounts. Shared Slate and Sprawl links can be opened by anyone who has the link, until I revoke it.
