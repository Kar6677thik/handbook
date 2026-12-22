---
title: Set up a laptop
description: From a blank Windows laptop to one that can build every project and operate Megatron.
owner: Kar6677thik
sidebar:
  order: 2
---

Install only what you need for the project in front of you. If a step slows you down, fix it here.

## Which tools does each project need?

| To work on | You need |
| --- | --- |
| [Flux](/projects/flux/), [ThreatLock](/projects/threatlock/), [NoiseCut](/projects/noisecut/), [CounterShift](/projects/countershift/) | Docker. The .NET SDK too, to build or test; Node 24 for ThreatLock |
| [Cachet](/projects/cachet/), [Sift](/projects/sift/), [Trigrep](/projects/trigrep/), [Kiln](/projects/kiln/) | WSL with uv, git and make |
| [Faultline](/projects/faultline/) | WSL with uv, **and** Docker Desktop connected to WSL |
| [DELPHI](/projects/delphi/) | uv, Node 24 with pnpm, Docker |
| [Cartographer](/projects/cartographer/) | uv |
| [Pitfall](/projects/pitfall/), this handbook, the [portfolio](/services/portfolio/) | Node 24 |
| [ReplayOps](/projects/replayops/) | the exact .NET SDK, Node 24 |
| [ConfidenceOS](/projects/confidenceos/), [ARIA](/projects/aria/) | Python 3.12, Node 24 |
| [Slate](/services/slate/), [Sprawl](/services/sprawl/), Orbit | .NET SDK, Node 24; pnpm for Slate web |
| [Socrates](/services/socrates/), [Hey Ann](/services/hey-ann/) | Node 24 |
| Operating Megatron | Tailscale, Git Bash, the private notes |

## Install

| Tool | Version | Why | Install |
| --- | --- | --- | --- |
| Git (with Git Bash) | any recent | every repo; most commands in this handbook are Git Bash | https://git-scm.com |
| Tailscale | current | the only way to reach Megatron | https://tailscale.com/download, then sign in to the owner's tailnet |
| GitHub CLI `gh` | current | PRs, workflow runs, attestation checks | `winget install GitHub.cli`, then `gh auth login` as `Kar6677thik` |
| `kubectl` | within one minor version of the cluster's k3s (check with `kubectl version`) | `deploy-app.ps1`, creating Secrets locally | `winget install Kubernetes.kubectl` |
| .NET SDK | **10.0.401** | every .NET project; ReplayOps and Orbit accept only this one | https://dotnet.microsoft.com/download |
| Node.js | 24 | every web project | https://nodejs.org |
| pnpm | current | DELPHI's frontend, Slate web | `corepack enable pnpm` |
| uv | **0.13.7** | every Python project; Cachet and Sift refuse other versions | https://docs.astral.sh/uv, once in Windows and once in WSL |
| WSL with Debian | current | the Linux-only projects | `wsl --install -d Debian`, then `sudo apt install git make curl` inside it |
| PowerShell 7 | current | `release-orbit.ps1`, `smoke-container.ps1` (others run on Windows PowerShell 5.1) | `winget install Microsoft.PowerShell` |
| Docker Desktop | current | databases for tests, whole-project demos, Orbit's images | https://docker.com |
| Python | 3.12 | ConfidenceOS, ARIA, small scripts | https://python.org |

Docker Desktop and WSL share the laptop's memory. If everything crawls, run `wsl --shutdown` or quit Docker when you don't need them.

## Connect to Megatron and clone

```sh
# 1. Tailscale: sign in, then check you can see Megatron
tailscale status                       # lists megatron

# 2. SSH: your public key must be authorised on Megatron (see the private notes).
#    Add it from a machine that already has access, or at Megatron's keyboard.
export MEGATRON='<from private notes>'
ssh $MEGATRON 'echo ok'

# 3. Clone the repos
mkdir -p ~/Documents/Study/Projects && cd ~/Documents/Study/Projects
gh repo clone Kar6677thik/handbook
gh repo clone Kar6677thik/<project>        # the ones you need; names are on each project page

# 4. Build Orbit and run its tests (Windows PowerShell, from orbit-cloud)
#    ./scripts/build-local.ps1  then the test commands on the Orbit page

# 5. Check the laptop by building this handbook
cd handbook && npm install && npm run build
```

You should now be able to open `https://localhost:7443` after `./scripts/start-local.ps1` (see [Orbit](/services/orbit/#run-it-locally)), and `http://localhost:4321` after `npm run dev` in the handbook.

## The `.local` folder in orbit-cloud

`orbit-cloud/.local/` is git-ignored and holds the owner's working files: release records and bundles (`.local/releases/`) and the filled-in Identity manifest. Deployer kubeconfigs and copied keys must be deleted right after use.

**Don't wipe this folder** on the owner's laptop: it currently holds files that exist nowhere else (listed in the private notes). Move them to their proper place before replacing the laptop.

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| A Linux-only project is slow or behaves oddly in WSL | clone it inside WSL (`~/`), not under `/mnt/c` |
| Scripts fail with `bad interpreter` or `\r` in WSL | they were checked out with Windows line endings; clone again inside WSL |
| `uv` says the project needs another version | `uv self update <version>` |
| `ssh $MEGATRON` times out | Tailscale isn't signed in on the laptop: [Can't reach Megatron](/runbooks/megatron-unreachable/) |
| kubectl on Megatron says `permission denied` loading its config file | prefix remote commands with `export KUBECONFIG=$HOME/.kube/config;` |
| `no matches found` from a kubectl command on Megatron | Megatron's shell is zsh, which expands `[*]`; quote the argument |
| A second `sudo` in one non-interactive SSH session fails | put the commands in one script and run it with a single `sudo` |
| `#Requires -Version 7.0` error | run that script with `pwsh`, not `powershell` |
