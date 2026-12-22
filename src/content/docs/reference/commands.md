---
title: Command cheat sheet
description: The commands I use often, ready to paste.
owner: Kar6677thik
sidebar:
  order: 4
---

`$MEGATRON` comes from the [private notes](/start-here/private-details/).

## Get in

```sh
export MEGATRON='<from private notes>'
ssh $MEGATRON
export KUBECONFIG=$HOME/.kube/config      # on Megatron, before any kubectl
```

One command without logging in:

```sh
ssh $MEGATRON 'export KUBECONFIG=$HOME/.kube/config; kubectl get pods -A'
```

## What's going on?

```sh
kubectl get pods -A | grep -vE 'Running|Completed'               # only the problems
kubectl get events -A --field-selector type=Warning --sort-by=.lastTimestamp | tail
kubectl top pods -A --sort-by=memory | head
kubectl get cronjobs -A                                          # backups and updaters: when they last ran
df -h /; free -m; uptime
```

## One app

```sh
kubectl -n <ns> logs deploy/<name> --tail=100 -f                 # follow the logs
kubectl -n <ns> logs deploy/<name> --previous                    # why it crashed
kubectl -n <ns> describe pod <pod> | tail -20                    # why it won't start
kubectl -n <ns> rollout restart deploy/<name>
kubectl -n <ns> get deploy <name> -o jsonpath='{.spec.template.spec.containers[0].image}{"\n"}'   # what version is this?
```

## Public sites

```sh
curl -s -o /dev/null -w '%{http_code}\n' https://book.karthiksurkanti.in/healthz
systemctl --user status $TUNNEL_SERVICE                          # on Megatron: the tunnel
```

The full check is [here](/operations/monitoring-and-alerts/#the-manual-health-check).

## Releases

```sh
gh run list -R Kar6677thik/<repo> -L 5                           # did it build?
gh run view -R Kar6677thik/<repo> <id> --log-failed              # why not?
kubectl -n orbit-updater get jobs --sort-by=.metadata.creationTimestamp | tail -3   # did the updater run?
```

Each app's deploy and rollback: [Deployment](/operations/deployment/).

## Projects

```sh
make setup && make check                                         # Cachet, Sift, Trigrep (WSL)
./scripts/dev.sh check                                           # Kiln (WSL)
uv sync --frozen && uv run pytest                                # DELPHI (from backend/), Faultline (WSL)
dotnet test                                                      # Flux, ThreatLock (Docker running)
npm ci && npm test                                               # Pitfall
```

## Git

```sh
git status -sb                                                   # branch, and how far ahead or behind
git log --oneline @{u}..                                         # commits not pushed yet
git branch -vv | grep -v origin/                                 # branches that exist only here
git revert <commit> && git push                                  # undo something already pushed
```

Every repo with something unpushed, from the projects folder:

```sh
for d in */; do [ -d "$d/.git" ] && n=$(git -C "$d" log --oneline --branches --not --remotes | wc -l) && [ "$n" -gt 0 ] && echo "$n  $d"; done
```

## WSL and Docker

```powershell
wsl -d Debian                    # open it
wsl --shutdown                   # give Windows its memory back
```

```sh
docker compose down -v           # stop a project's stack AND delete its data
docker system df                 # what is using the disk
```

## This handbook

```sh
npm run dev                      # preview
npm run build                    # build, check links, check for private details
npm run audit                    # stale pages and TODOs
npm run audit -- --repos         # projects that changed since their page was written
```
