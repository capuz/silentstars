---
repo: "square/swift-modals"
name: "swift-modals"
description: "A framework for presenting modal content deterministically in an iOS application."
readmeQualityOk: true
url: "https://github.com/square/swift-modals"
homepage: "https://square.github.io/swift-modals/documentation/"
language: "Swift"
languages: ["Swift"]
languagePcts: [100]
stars: 16
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 25
recentReleases: 2
createdAt: "2025-03-28T22:54:19Z"
lastCommitAt: "2026-11-30T14:12:24Z"
lastReleaseAt: "2026-11-17T16:22:32Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 69
undervaluedScore: 41
maintainers: ["robmaceachern", "johnnewman-square", "amorde"]
openGraphImageUrl: "https://opengraph.githubassets.com/b6303ce89f9c3c86f16db9f8c90e7bb05ca82bb6cc0fa169d89d309c95433ab1/square/swift-modals"
---

# Modals

A framework for presenting modal content deterministically in an iOS application.

Modals supports both true modals as well as similar content overlay presentations which are not technically modal in nature, such as toasts.

## Design

The Modals framework is designed to solve a couple of problems in large scale applications.

- Determinism. Modal lifetime is explicitly managed, and modal ordering is based on the shape of the view controller hierarchy. Unlike vanilla UIKit, there can be no surprises about what is top-most or what will be removed when calling `dismiss`.

- A declarative model. Modals works well with Workflow, to represent all currently visible modals in a declarative way, and could be adapted to other declarative interfaces as well.
