---
repo: "Azure/double"
name: "double"
description: "Azure Service Doubles to allow your real tests to use a fake cloud"
readmeQualityOk: true
url: "https://github.com/Azure/double"
language: "Rust"
languages: ["Rust"]
languagePcts: [86]
stars: 8
forks: 11
openIssues: 114
closedIssues: 129
watchers: 1
contributors: 3028
recentReleases: 10
createdAt: "2026-12-09T21:41:51Z"
lastCommitAt: "2026-12-31T11:28:53Z"
lastReleaseAt: "2026-12-31T10:51:45Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 90
undervaluedScore: 67
maintainers: ["dblock", "nihaue", "ashutoshtiwari128"]
openGraphImageUrl: "https://opengraph.githubassets.com/5695763dbe1e3d4a1526a46c4dccdbdce8c723b0b3929ab5417521366ed642a1/Azure/double"
---

# Azure Double

**Real tests. Fake cloud.**

> **Experimental, for development and testing only.** All commands, output, and behavior may change in any version. Don't use in production or as a substitute for Azure services, and never enter production credentials.

**Local test doubles for Azure applications.**

Azure Double lets you test Azure applications locally, with control over identity, resource state, and failure scenarios. Its goal is a small, hermetic environment that published Azure clients can use through local endpoints. For more details on its motivation, see [Why Azure Double?](https://github.com/Azure/double/blob/HEAD/docs/motivation.md).

Azure Double emulates some Azure services and implements part of each API. [Services](https://github.com/Azure/double/blob/HEAD/docs/services.md) lists the emulated services and well-known services that aren't emulated, and counts the implemented operations in each API that has a pinned specification.

The name comes from *test doubles*: substitutes for a dependency during testing. Azure Double focuses on **fakes**, which implement useful service behavior so an application can exercise its real interactions.
