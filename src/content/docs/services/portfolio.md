---
title: Portfolio
description: My public site at karthiksurkanti.in. Pushing to main puts it live in about five minutes.
owner: Kar6677thik
repo: Kar6677thik/karthiksurkanti.in
sidebar:
  order: 9
---

## What it does

Shows my projects as case studies: the simple version, the fix, and the measured difference. `resume.karthiksurkanti.in` serves my resume as a PDF from the same app. If it's down, only the site is affected.

## At a glance

| | |
| --- | --- |
| Repository | [Kar6677thik/karthiksurkanti.in](https://github.com/Kar6677thik/karthiksurkanti.in) |
| Stack | Astro, static HTML served by nginx |
| Runs on | Megatron, namespace `app-portfolio`; a [catalog app](/operations/catalog-apps/) |
| Data | none |
| Health | [`/healthz`](https://karthiksurkanti.in/healthz) |
| Alerts | probed every minute; an outage shows in the Orbit console |

## Change something

| To change | Edit |
| --- | --- |
| A case study, or its numbers | one file in `src/content/work/`; `featured: true` puts it on the home page |
| Intro, experience, achievements, other projects | `src/data/home.ts` |
| What the dots act out | `src/data/scenes.ts` |
| The resume | replace the PDF in `public/`, keeping its name |

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # also refuses private server details
```

The repository is public. Its `CLAUDE.md` says what must never go in it.

## Deploy and roll back

Push to `main`. Actions builds the image and the updater on Megatron deploys it within about five minutes, exactly like [this handbook](/services/handbook/#deploy). To roll back, `git revert` the commit and push.

A change to CPU, memory, port or health path needs a catalog release instead.
