---
repo: "no-inspi/karpenter-scaleway"
name: "karpenter-scaleway"
description: "Karpenter cloud provider for Scaleway Kubernetes (Kapsule supported, Kosmos experimental)"
readmeQualityOk: true
url: "https://github.com/no-inspi/karpenter-scaleway"
language: "Go"
languages: ["Go"]
languagePcts: [93]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 3
createdAt: "2026-11-15T10:02:33Z"
lastCommitAt: "2026-12-15T17:00:56Z"
lastReleaseAt: "2026-12-04T16:19:29Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 33
maintainers: ["no-inspi"]
openGraphImageUrl: "https://opengraph.githubassets.com/00e4204f9d12eb69630cb342d3bf734447d3aa12b9eb1ce666d14759259f269e/no-inspi/karpenter-scaleway"
---

# karpenter-provider-scaleway

Built and maintained by [Costlyst](https://costlyst.com), Kubernetes cost
optimisation.

A [Karpenter](https://karpenter.sh) cloudprovider for Scaleway-managed
Kubernetes — one binary, one Helm chart, auto-detects the cluster type at
boot.

| Cluster type | Support |
|---|---|
| **Kapsule** | Supported. Each NodeClaim is a Kapsule pool of size 1. |
| **Kosmos** (multicloud) | **Experimental**, see the warning below. |

> **Kosmos support is experimental.** It is not covered by the
> validation done on Kapsule and has two known issues:
> - the node registration key (`SCW_SECRET_KEY`) is written in clear text
>   into the instance cloud-init, so anyone who can read the instance
>   user-data or `/var/log/cloud-init*` on the node can read it. Use a
>   dedicated key limited to `KubernetesExternalNodeRegister` and rotate it;
> - a node replacing an expired one can come up without a pod CIDR and stay
>   `NotReady` (CNI error `no IP ranges specified`).
>
> Do not use the Kosmos backend in production yet.
