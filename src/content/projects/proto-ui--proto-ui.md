---
repo: "Proto-UI/Proto-UI"
name: "Proto-UI"
description: "A UI component generation solution that starts from the essence of interaction"
readmeQualityOk: true
url: "https://github.com/Proto-UI/Proto-UI"
homepage: "https://proto-ui.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [78]
topics: ["collaboration", "headlessui", "mit-license", "shadcn-ui", "ui-components", "web-components"]
stars: 40
forks: 17
openIssues: 20
closedIssues: 475
watchers: 2
contributors: 14
recentReleases: 1
createdAt: "2024-08-09T06:15:41Z"
lastCommitAt: "2026-12-18T22:17:23Z"
lastReleaseAt: "2026-09-20T10:28:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 65
maintainers: ["cyjin-yl"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/840178061/ed4c286d-4603-4522-a0b0-d9cb1fc8730a"
discussionCount: 4
---

# Proto UI

**Proto UI is a framework-independent component interaction protocol and a toolchain for projecting the same prototype into different hosts.**

A Proto UI _prototype_ describes the identity and interaction semantics of a component. Adapters translate that protocol into React, Vue, Web Components, and, over time, other platforms. The goal is to make interaction logic explicit, testable, reusable, and portable across ecosystems.

English | [中文](https://github.com/Proto-UI/Proto-UI/blob/HEAD/README.zh-CN.md)

> **Status:** Proto UI is a v0 project. The stable onboarding channel is npm `latest` (currently `0.3.0`; [V-PROTO-UI-0012](https://github.com/Proto-UI/Proto-UI/blob/HEAD/spec/versions/V-PROTO-UI-0012.yaml)). Publication on the 0.3 line does not imply a v1 compatibility promise; evaluate the current boundaries before production adoption.

## The core idea

Component implementations change across frameworks, but the interactive subject should remain recognizable. Proto UI separates those layers:

```text
Prototype protocol -> Adapter -> Host component instance
```
