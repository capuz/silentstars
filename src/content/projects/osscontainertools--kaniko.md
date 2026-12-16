---
repo: "osscontainertools/kaniko"
name: "kaniko"
description: "Build Container Images In Kubernetes"
readmeQualityOk: true
url: "https://github.com/osscontainertools/kaniko"
homepage: "https://osscontainertools.org"
language: "Go"
languages: ["Go"]
languagePcts: [96]
stars: 473
forks: 34
openIssues: 31
closedIssues: 154
watchers: 3
contributors: 323
recentReleases: 0
createdAt: "2024-10-10T11:26:54Z"
lastCommitAt: "2026-12-16T16:18:54Z"
lastReleaseAt: "2025-07-17T22:25:49Z"
status: "thriving"
tags: ["funded"]
healthScore: 96
undervaluedScore: 37
maintainers: ["mzihlmann", "dependabot[bot]", "gary-wall"]
openGraphImageUrl: "https://opengraph.githubassets.com/e138487da90202103ead7cb41f479fe1f7ade545682cddfc78aa5cf7d3d6a38a/osscontainertools/kaniko"
fundingLinks: ["GITHUB:https://github.com/mzihlmann"]
discussionCount: 13
---

# kaniko - Build Images In Kubernetes

kaniko is a tool to build container images from a Dockerfile, inside a container
or Kubernetes cluster.

> **Important**
>
> This is a supported replacement of the original `GoogleContainerTools/kaniko`
> repository, which was archived in June of 2025.
> The focus of this fork is to keep dependencies up-to-date, fix bugs and improve performance.
> The images are available on docker hub [martizih/kaniko](https://hub.docker.com/r/martizih/kaniko).
> News and blog posts are on [osscontainertools.org](https://osscontainertools.org).
> If you are new here you can refer to our [Changelog Overview](https://github.com/osscontainertools/kaniko/blob/HEAD/CHANGELOG_OVERVIEW.md) for the main differences to Google's v1.24.0 release.

kaniko doesn't depend on a Docker daemon and executes each command within a
Dockerfile completely in userspace. This enables building container images in
environments that can't easily or securely run a Docker daemon, such as a
standard Kubernetes cluster.
