---
title: Pitfall
description: An on-call simulator and system design practice ground that runs entirely in the browser. In active development.
owner: Kar6677thik
repo: Kar6677thik/pitfall
repoCommit: 93bf760
commandsRun: 2026-12-22
sidebar:
  order: 9
---

Pitfall drops you into a fictional outage at 02:47. You read the dashboard, form a theory, change something, and check whether customers really recovered. Then you can rewind the decision and play the alternative. A Design Lab does the same for system design: build something from parts and watch it meet a traffic spike.

**Code:** [Kar6677thik/pitfall](https://github.com/Kar6677thik/pitfall) · **Stack:** React 19, TypeScript, Vite. No backend; saves live in the browser

## Pick it up

- **State:** milestones M0 to M6 are built: six missions, daily drills, a 36-problem practice ladder and a Design Lab with six levels.
- **To add a mission:** follow [`docs/AUTHORING.md`](https://github.com/Kar6677thik/pitfall/blob/main/docs/AUTHORING.md). It goes fixture first, then the model, then tests against numbers worked out by hand.
- **Plan and choices so far:** [`docs/DELIVERY.md`](https://github.com/Kar6677thik/pitfall/blob/main/docs/DELIVERY.md) and [`docs/DECISIONS.md`](https://github.com/Kar6677thik/pitfall/blob/main/docs/DECISIONS.md).

## Run it

Needs Node 24:

```sh
npm run app        # or double-click Pitfall.cmd; installs, builds and opens a window
```

To develop: `npm ci`, then `npm run dev`.

:::note
Saved runs belong to one browser profile **and** one address. The app, `npm run dev` and a different port each keep their own library, so a "missing" run is usually in another one.
:::

## Test it

```sh
npm run typecheck
npm test
npm run validate:seeds             # 200 variants per mission and a year of daily drills
npx playwright install chromium    # once
npm run test:e2e
```

**Checked 22 Dec 2026** on a fresh clone: the build, 296 tests and the full variant check passed. The browser tests were not run.

## Where the code starts

| Read | For |
| --- | --- |
| `src/sim/` | the simulation: a pure function from one second to the next. No clock, no randomness, no DOM |
| `src/scenarios/` | the missions, their variants and the checks a variant must pass before it is offered |
| `docs/ENGINE.md`, `docs/LAB.md` | the rules both simulators follow, with worked numbers |
| `docs/practice/README.md` | the system design ladder; useful without the app |

## The ideas to be able to explain

- **Deterministic replay.** State only changes through a pure reducer, so a saved list of actions reproduces a run exactly. Rewind, "what if" and tamper-checked replay files all come free with that.
- **A recovered dashboard isn't a recovered customer.** Several missions have a metric that turns green while customers are still failing.
- **Variants are proven playable.** For each seed, doing nothing must fail, the right fix must work, and no plausible wrong fix alone may.
