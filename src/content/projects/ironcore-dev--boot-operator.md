---
repo: "ironcore-dev/boot-operator"
name: "boot-operator"
description: "Kubernetes-based controller to manage Boot Infrastructure e.g. HTTPBoot, IPXEBoot"
readmeQualityOk: true
url: "https://github.com/ironcore-dev/boot-operator"
homepage: "https://ironcore.dev/boot-operator/"
language: "Go"
languages: ["Go"]
languagePcts: [93]
stars: 6
forks: 12
openIssues: 10
closedIssues: 39
watchers: 12
contributors: 25
recentReleases: 1
createdAt: "2024-03-22T11:57:24Z"
lastCommitAt: "2026-12-07T12:32:47Z"
lastReleaseAt: "2026-11-17T12:37:17Z"
status: "watched"
tags: ["hidden_gem", "community_watch", "fork_magnet"]
healthScore: 93
undervaluedScore: 82
maintainers: ["dependabot[bot]", "afritzler", "gonzolino"]
openGraphImageUrl: "https://opengraph.githubassets.com/5ad152ef78517784bd42b16a79f85f73b4dedb80aa632c9f16c019791d13a510/ironcore-dev/boot-operator"
discussionCount: 0
---

# boot-operator

The Boot Operator is a Kubernetes controller designed to streamline the management of Boot infrastructure such as HTTPBoot within Kubernetes environments. This operator simplifies network booting processes by automating HTTPBoot UKI URL generation and ignition content delivery based on Kubernetes Custom Resource Definitions (CRDs).

## Key Components
- __HTTP Boot Server__: Serves dynamic HTTP Boot Responses and ignition content through HTTP endpoints, tailored to individual machine specifications.

- __Reconciler__: Configures the HTTP Server based on the desired state specified in `HTTPBootConfig` CRs, ensuring the server's configuration aligns with cluster resources.

- __Translator (Optional)__: Converts `BootConfig` CustomResources from MetalAPI provided by `Ironcore` into the format expected by the HTTPBoot Operator, enhancing integration capabilities.

## HTTP Server Endpoints
- `/ignition/{UUID}`: Matches an `HTTPBootConfig` using the provided `{UUID}` (Spec.systemUUID) and serves the associated ignition content.
