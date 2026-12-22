---
title: Monitoring & alerts
description: Where to look when you want to know if things are healthy, and what each alert means.
owner: Kar6677thik
sidebar:
  order: 4
---

:::caution[Alerts exist, but nothing notifies you]
Every public site is probed once a minute; an outage shows as a site-down alert in the Orbit console. Orbit only evaluates alerts while it's open, and nothing pushes a notification (no email, phone or chat). Until a notifier exists, open Orbit or run the check below every few days.
:::

## Where to look

| What | Tool | How |
| --- | --- | --- |
| Cluster overview: workloads, pods, events, current CPU and memory | Orbit console | `https://orbit.<tailnet>` (tailnet; password + code). Read-only, no history |
| Pods, events, logs | `kubectl` on Megatron | `ssh $MEGATRON`, `export KUBECONFIG=$HOME/.kube/config`, then the commands below |
| Logs | `kubectl logs` | kept only while the pod exists; nothing is shipped anywhere |
| Host health | SSH | `df -h`, `free -m`, `uptime`, `systemctl --failed`, `systemctl --user status $TUNNEL_SERVICE` |
| Uptime checks | blackbox probes, every minute | site-down alerts on the Orbit console, for every public site |
| Provider status | | cloudflarestatus.com, status.tailscale.com, githubstatus.com |

## The manual health check

From any machine with Git Bash:

```sh
D=karthiksurkanti.in
for u in $D/healthz resume.$D/ delphi.$D/ book.$D/healthz lib.$D/ auth.$D/.well-known/oauth-authorization-server; do
  printf '%s  %s\n' "$(curl -s -o /dev/null -m 15 -w '%{http_code}' "https://$u")" "$u"; done             # expect 200
for s in mcp canvas-mcp socrates-mcp heyann-mcp hub-mcp; do
  printf '%s  %s\n' "$(curl -s -o /dev/null -m 15 -w '%{http_code}' -X POST -H 'content-type: application/json' -d '{}' "https://$s.$D/mcp")" "$s"; done   # expect 401
```

From a tailnet device:

```sh
ssh $MEGATRON 'export KUBECONFIG=$HOME/.kube/config
  kubectl get pods -A | grep -vE "Running|Completed"      # anything listed is a problem
  kubectl get events -A --field-selector type=Warning --sort-by=.lastTimestamp | tail -20
  kubectl get cronjobs -A                                  # LAST SCHEDULE recent, SUSPEND False
  df -h | tail -n +2'                              # alarm above 85% used
```

If anything is wrong: [If something is broken](/start-here/if-something-is-broken/).

## Alerts

Every alert must have a runbook. An alert nobody knows how to handle just gets ignored.

| Alert | Means | Severity | Goes to | Runbook |
| --- | --- | --- | --- | --- |
| Site down | a probed site failed two checks in a row (about 2 minutes) | critical | the Orbit console only; no notification | [A public site is down](/runbooks/public-site-down/) |

Worth adding, in this order: a free hosted uptime checker on the public sites, because it can send email and still works when Megatron is off; an alert when a backup hasn't succeeded for two days; and disk use above 85%.
