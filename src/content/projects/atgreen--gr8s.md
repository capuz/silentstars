---
repo: "atgreen/gr8s"
name: "gr8s"
description: "An experimental Kubernetes implementation in Common Lisp with an eBPF dataplane."
readmeQualityOk: true
url: "https://github.com/atgreen/gr8s"
language: "Common Lisp"
languages: ["Common Lisp"]
languagePcts: [89]
stars: 5
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-03T12:32:03Z"
lastCommitAt: "2026-11-30T14:16:09Z"
lastReleaseAt: "2026-11-27T14:26:13Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 64
maintainers: ["atgreen"]
openGraphImageUrl: "https://opengraph.githubassets.com/62024867858030772f2a39270fe2d7ae1a942a79a2cd3d5dc19ce73658a878a9/atgreen/gr8s"
---

# gr8s

**Kubernetes-compatible clusters, built from scratch in Common Lisp — with an eBPF dataplane you can run on its own.**

**One executable is a complete Kubernetes-compatible cluster.** gr8s puts a
Kubernetes-compatible API server, controllers, scheduler, node agent,
container runtime, networking, DNS, ingress, storage, metrics, a dashboard,
and the datastore into a single native binary. Copy it to a Linux machine, run `gr8s serve`, and use `kubectl` and
standard Kubernetes manifests. The same file scales out: run it as
`gr8s agent` to add worker nodes, or as `gr8s serve --join` to add
control-plane members for a [highly available](https://github.com/atgreen/gr8s/blob/HEAD/docs/high-availability.md),
Raft-replicated control plane.
