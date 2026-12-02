---
repo: "thonicdev/kubetower"
name: "kubetower"
description: "Kubernetes console for your desktop and your cluster — Windows, macOS, Linux, or in-cluster with SSO"
readmeQualityOk: true
url: "https://github.com/thonicdev/kubetower"
homepage: "https://kubetower.dev"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [61, 38]
topics: ["desktop-app", "devops", "k8s", "kubernetes", "kubernetes-dashboard", "platform-engineering", "sre", "sso"]
stars: 5
forks: 0
openIssues: 23
closedIssues: 109
watchers: 0
contributors: 1
recentReleases: 7
createdAt: "2026-11-22T21:35:32Z"
lastCommitAt: "2026-12-01T22:54:46Z"
lastReleaseAt: "2026-11-29T10:43:01Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 95
undervaluedScore: 65
maintainers: ["Thomas6013"]
openGraphImageUrl: "https://opengraph.githubassets.com/b80e73f4dc7cc164f921c82bf4d5b72420907dc63cc165da0d056e0e216f6f42/thonicdev/kubetower"
---

# KubeTower

**A Kubernetes console you run yourself, on your desktop or inside a cluster: one binary, AGPL-3.0-only.**

- **One binary, two profiles.** A desktop window on the clusters in your kubeconfig, or a shared console in a cluster behind single sign-on (`--incluster`).
- **Your RBAC, enforced.** In a cluster, every read and every action is checked against the signed-in person's own permissions and recorded in an audit log.
- **Safe by construction.** The Go backend is the only Kubernetes client; no credential ever reaches the browser. Every write shows a dry run first.
- **Everything in one place.** Every kind including custom resources, logs, shells, port-forwards, metrics, Helm releases, multi-cluster.
- **No telemetry.** The only call the desktop makes on its own is a check for a newer release (`KT_UPDATE_CHECK=off` turns it off).
