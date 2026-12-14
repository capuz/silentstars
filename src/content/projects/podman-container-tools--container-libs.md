---
repo: "podman-container-tools/container-libs"
name: "container-libs"
description: "Monorepository with libraries used by the containers projects."
readmeQualityOk: true
url: "https://github.com/podman-container-tools/container-libs"
language: "Go"
languages: ["Go"]
languagePcts: [97]
stars: 130
forks: 211
openIssues: 250
closedIssues: 109
watchers: 2
contributors: 1594
recentReleases: 1
createdAt: "2025-08-07T10:31:49Z"
lastCommitAt: "2026-12-14T19:40:35Z"
lastReleaseAt: "2026-10-22T15:57:45Z"
status: "thriving"
tags: ["needs_contributors", "fork_magnet"]
healthScore: 84
undervaluedScore: 49
maintainers: ["mtrmac", "Honny1", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8f5063d6352aa3ebd176996584f1e7c2dfcdf3cd6f00d09510ff43f3cc769de7/podman-container-tools/container-libs"
---

# container/container-libs

This repository is a **monorepo** combining several core Go libraries and utilities from the [containers](https://github.com/containers) project.  

It brings together:  

- **[`common`](https://github.com/podman-container-tools/container-libs/blob/HEAD/common/)** → Shared Go code and configuration used across multiple containers projects.  
- **[`storage`](https://github.com/podman-container-tools/container-libs/blob/HEAD/storage/)** → A Go library for managing container images, layers, and containers.  
- **[`image`](https://github.com/podman-container-tools/container-libs/blob/HEAD/image/)** → A Go library for interacting with container images and registries.  

These components are used by major container tools such as [Podman](https://github.com/containers/podman), [Buildah](https://github.com/containers/buildah), [CRI-O](https://github.com/cri-o/cri-o), and [Skopeo](https://github.com/containers/skopeo).

---

## Building

Each subproject has its own README.md file with more instructions.

## Contributing

We welcome contributions!
