---
title: Overview
description: Pick what you came to do. Every answer is one click away.
owner: Kar6677thik
sidebar:
  order: 1
---

This is my manual for my own work: the projects I've built, and the home server that runs some of them. It assumes I've forgotten everything and have no AI to ask.

## What did you come to do?

| I want to… | Go to |
| --- | --- |
| Get back into a project | [Projects](/projects/) |
| Remember where I solved something | [Where did I solve that?](/projects/where-did-i-solve-that/) |
| Fix something that's broken | [If something is broken](/start-here/if-something-is-broken/) |
| Look up a command | [Command cheat sheet](/reference/commands/) |
| Set up a new laptop | [Set up a laptop](/projects/set-up-a-laptop/) |
| Release or roll back an app | [Deployment](/operations/deployment/) |
| Put a new app online | [Catalog apps](/operations/catalog-apps/#onboard-a-new-app) |
| Get lost data back | [Backups & restore](/operations/backups-and-restore/) |
| See what needs doing this month | [Recurring tasks](/operations/recurring-tasks/) |
| Talk about a project in an interview | its [project page](/projects/), under "The ideas to be able to explain" |

## The whole system in one paragraph

Everything I host runs on **Megatron**, one home server with a small Kubernetes cluster (k3s). Public sites on `karthiksurkanti.in` reach it through a Cloudflare Tunnel; private apps are reachable only from my own devices over Tailscale. GitHub Actions builds the images. The [system overview](/architecture/system-overview/) has the diagram.

## What hurts most if it breaks

| What | Why | Read |
| --- | --- | --- |
| Slate | It holds my notes | [Slate](/services/slate/) |
| The domain | If it lapses, every public site goes with it | [DNS, domains & certificates](/infrastructure/dns-domains-certificates/) |
| Orbit Identity | Claude and ChatGPT lose every connector | [Orbit Identity](/services/orbit-identity/) |
| Megatron's disk | Everything is on it, so the backups have to be good | [Backups & restore](/operations/backups-and-restore/) |

## How far to trust a page

The tag under each title says who last checked it. **Verified** means I checked it myself. **Commands run** means a script ran the commands on that date, and the page says which ones. **Not verified yet** means treat it as a draft.

This site is public, so addresses, usernames and ports are left out: see [Private details](/start-here/private-details/).
