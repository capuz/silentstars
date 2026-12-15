---
repo: "rcore-os/tgoskits"
name: "tgoskits"
description: "An integrated os-level crates repository for operating system and virtualization development"
readmeQualityOk: true
url: "https://github.com/rcore-os/tgoskits"
homepage: "http://rcore-os.cn/tgoskits/"
language: "Rust"
languages: ["Rust"]
languagePcts: [78]
stars: 90
forks: 197
openIssues: 229
closedIssues: 483
watchers: 0
contributors: 325
recentReleases: 0
createdAt: "2026-03-13T00:54:03Z"
lastCommitAt: "2026-12-15T09:46:00Z"
lastReleaseAt: "2026-04-16T04:17:32Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 92
undervaluedScore: 49
maintainers: ["ZR233", "silicalet", "calef"]
openGraphImageUrl: "https://opengraph.githubassets.com/b23599b9162037b38360325f26b42c29225dff84d552c5de810906b2f9d27cbc/rcore-os/tgoskits"
discussionCount: 18
---

English | [中文](https://github.com/rcore-os/tgoskits/blob/HEAD/README_CN.md)

## 1. Introduction

TGOSKits is an integrated repository for operating system and virtualization development. It brings together ArceOS, StarryOS, Axvisor, shared components, platform crates, and driver infrastructure in one workspace. A unified `cargo xtask` entry point is used for build, run, debug, and test workflows, making the repository suitable for component development, cross-system integration, and system-level validation.

Project site: [https://rcore-os.cn/tgoskits/](https://rcore-os.cn/tgoskits/). To understand the project scope and system relationships, start from the [TGOSKits documentation](https://rcore-os.cn/tgoskits/docs/introduction).

## 2. Repository

TGOSKits brings multiple standalone subprojects into the root repository through Git Subtree and provides unified entry points for building, running, testing, and documentation. The main directories are:
