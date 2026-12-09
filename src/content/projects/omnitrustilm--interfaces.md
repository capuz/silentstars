---
repo: "OmniTrustILM/interfaces"
name: "interfaces"
description: "ILM - interfaces definitions and common objects for the platform"
readmeQualityOk: true
url: "https://github.com/OmniTrustILM/interfaces"
homepage: "https://omnitrust.com"
language: "Java"
languages: ["Java"]
languagePcts: [100]
topics: ["interfaces", "connector-sdk", "ilm", "java", "openapi", "rest-api"]
stars: 6
forks: 10
openIssues: 79
closedIssues: 247
watchers: 1
contributors: 14
recentReleases: 0
createdAt: "2021-11-22T17:49:06Z"
lastCommitAt: "2026-12-09T16:14:38Z"
lastReleaseAt: "2023-02-09T19:31:10Z"
status: "thriving"
tags: ["legacy_hero", "funded", "fork_magnet"]
healthScore: 94
undervaluedScore: 94
maintainers: ["ivosh", "lubomirw", "3keyroman"]
openGraphImageUrl: "https://opengraph.githubassets.com/475c3a77322921133e4d36cadb9e4dcc41d3e0ffd50655cc59ec6a066b2df562/OmniTrustILM/interfaces"
fundingLinks: ["GITHUB:https://github.com/OmniTrustILM", "CUSTOM:https://www.omnitrust.com"]
discussionCount: 0
---

# ILM Interfaces

> This repository is part of the open source project ILM. You can find more information about the project at [ILM](https://github.com/OmniTrustILM/ilm) repository, including the contribution guide.

`Interfaces` is a set of interfaces related to the platform APIs and communication between the platform and available `Connectors`. It contains a description of the interfaces that can be treated as a reference for the developers and integrators.

These interfaces have to be generally applied when extending the platform, in case you would like to develop custom `Connectors` providing some specific functionality or implementing some proprietary protocols.

## Core interfaces

`Core` interfaces are the interfaces that are used by the platform to communicate with the `Connectors` and the clients.

You can find the detailed description of the interfaces in the following sections:
- [Core interfaces](https://github.com/OmniTrustILM/interfaces/blob/HEAD/src/main/java/com/otilm/api/interfaces/core)

## Protocol interfaces

`Protocol` interfaces can be used to create a custom implementation and behavior for standard certificate management protocols.
