---
title: ReplayOps
description: A control plane for failed Zapier, Make and n8n workflows. Specified in full, barely started.
owner: Kar6677thik
repo: Kar6677thik/ReplayOps
repoCommit: 2860ed0
commandsRun: 2026-12-22
sidebar:
  order: 22
---

ReplayOps is meant to notice failed automations across tools like Zapier and n8n, explain them, and replay them safely, with approvals and no duplicate side effects. So far it is a complete set of planning documents and one thin slice: a status endpoint and a page that shows it.

**Code:** [Kar6677thik/ReplayOps](https://github.com/Kar6677thik/ReplayOps) · **Stack:** .NET 10, Angular, PostgreSQL

## Pick it up

- **Where I left off:** `main` holds only M0-T01, the status slice. **M0-T02, PostgreSQL migrations and a restricted runtime role, is on the unmerged branch `fnd/M0-T02`.** Start from that branch.
- **Next:** review and merge M0-T02, then M0-T03 in the [implementation plan](https://github.com/Kar6677thik/ReplayOps/blob/main/docs/planning/IMPLEMENTATION_PLAN.md).
- `docs/planning/PROJECT_STATUS.md` lags behind the code. Trust the branch.

## Run it

Needs the .NET SDK 10.0.401 exactly, and Node 24. In PowerShell:

```powershell
dotnet restore ReplayOps.slnx --locked-mode --configfile NuGet.Config
dotnet run --project backend/Api/ReplayOps.Api.csproj     # terminal 1

cd frontend; npm ci; npm start                            # terminal 2
```

## Test it

```powershell
dotnet build ReplayOps.slnx --no-restore
dotnet test ReplayOps.slnx --no-build --no-restore
cd frontend; npm test; npm run e2e        # first: npx playwright install chromium
```

**Checked 22 Dec 2026** on a fresh clone: `main` restores and builds with no warnings. The tests, the frontend and the M0-T02 branch were not run.

## Where the code starts

| Read | For |
| --- | --- |
| `docs/00_DOCUMENT_INDEX.md` | which of the planning documents to read |
| `docs/03_ARCHITECTURE.md`, `docs/04_DATA_MODEL.md` | the design to build towards |
| `backend/Api/Program.cs` | the whole backend, for now |
| `frontend/src/app/` | the frontend's one real call |
