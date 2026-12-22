---
repo: "Azure/double"
name: "double"
description: "Azure Service Doubles to allow your real tests to use a fake cloud"
readmeQualityOk: true
url: "https://github.com/Azure/double"
language: "Rust"
languages: ["Rust"]
languagePcts: [87]
stars: 5
forks: 7
openIssues: 33
closedIssues: 60
watchers: 1
contributors: 3017
recentReleases: 10
createdAt: "2026-12-09T21:41:51Z"
lastCommitAt: "2026-12-22T12:45:50Z"
lastReleaseAt: "2026-12-22T08:55:30Z"
status: "thriving"
tags: ["solo_builder", "release_machine", "fork_magnet"]
healthScore: 92
undervaluedScore: 73
maintainers: ["nihaue", "dblock", "oleksandr-bilyk"]
openGraphImageUrl: "https://opengraph.githubassets.com/44328c8aae9da9ae4568bb7c1e740a751a5025de6f37efed0fbf75cf49c0f75b/Azure/double"
---

# Azure Double

**Real tests. Fake cloud.**

> **Experimental, for development and testing only.** All commands, output, and behavior may change in any version. Don't use in production or as a substitute for Azure services, and never enter production credentials.

**Local test doubles for Azure applications.**

Azure Double lets you test Azure applications locally, with control over identity, resource state, and failure scenarios. Its goal is a small, hermetic environment that published Azure clients can use through local endpoints. For more details on its motivation, see [Why Azure Double?](https://github.com/Azure/double/blob/HEAD/docs/motivation.md).

The name comes from *test doubles*: substitutes for a dependency during testing. Azure Double focuses on **fakes**, which implement useful service behavior so an application can exercise its real interactions.

## Installation

Azure Double runs in a container. Install [Podman](https://podman.io/docs/installation) ([or Docker](https://github.com/Azure/double/blob/HEAD/docs/docker.md)). On a Mac or Windows, run `podman machine init` once, then `podman machine start`.
