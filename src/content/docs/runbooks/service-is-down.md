---
title: Service is down
description: Triage for one app on Megatron that is erroring, restarting or slow.
owner: Kar6677thik
sidebar:
  order: 2
---

**Symptoms:** one app returns 5xx, times out, or its pod isn't `Running`. If several apps fail together, start with [Can't reach Megatron](/runbooks/megatron-unreachable/).

Run these on Megatron. Each app's namespace is in the [inventory](/infrastructure/inventory/#workloads-in-the-cluster).

```sh
ssh $MEGATRON
export KUBECONFIG=$HOME/.kube/config
NS=<namespace>
kubectl -n $NS get deploy,statefulset      # the names to use as <name> below
```

## 1. What state is it in?

```sh
kubectl -n $NS get pods -o wide
kubectl -n $NS get events --sort-by=.lastTimestamp | tail -15
```

| Status | Meaning | Do |
| --- | --- | --- |
| `Running`, `1/1` | the app is up, so the fault is in the route or in the app itself | read the logs, then [A public site is down](/runbooks/public-site-down/) |
| `Running`, `0/1` | its health check is failing | read the logs; a dependency is often down |
| `CrashLoopBackOff` | it starts and dies | logs of the last crash, below |
| `OOMKilled` (in `describe`) | it ran out of memory | restart it; if it returns, find the leak or raise the limit |
| `ImagePullBackOff` | the image can't be fetched | check the image name and GHCR. Images imported by hand must be imported again |
| `Pending` | no room, or its volume isn't available | `kubectl -n $NS describe pod <pod>`, last lines |
| `CreateContainerConfigError` | a Secret or ConfigMap is missing | `describe` names it; see [Secrets management](/access/secrets-management/) |

## 2. What does it say?

```sh
kubectl -n $NS logs deploy/<name> --tail=100
kubectl -n $NS logs deploy/<name> --previous --tail=100     # the crash before this one
```

## 3. Is the machine healthy?

```sh
df -h /          # over 85% used is a problem; a full disk breaks everything
free -m
kubectl top pods -A --sort-by=memory | head
```

Then check the "Dependencies" table on the [app's page](/services/).

## 4. Fix it

**It broke right after a release:** [roll back](/operations/deployment/#rollback-summary).

**Nothing changed:** restart it once.

```sh
kubectl -n $NS rollout restart deploy/<name>
kubectl -n $NS rollout status deploy/<name> --timeout=180s
```

If the same failure returns, stop restarting and read the logs. **Never scale an app above one replica to fix it:** the ones with a volume assume they are alone, and two copies can corrupt the data.

## 5. Check it worked

The pod is `1/1` and its restart count stays put for five minutes. Then load the app, using the expected answers in [Deployment → Verify](/operations/deployment/#verify-any-app).
