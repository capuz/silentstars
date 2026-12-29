---
repo: "hyodotdev/openiap"
name: "openiap"
description: "Standardized protocol for in-app purchases across all platforms — backed by Meta & Amazon"
readmeQualityOk: true
url: "https://github.com/hyodotdev/openiap"
homepage: "https://openiap.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [47]
topics: ["cross-platform", "iap", "in-app-purchase", "in-app-purchases", "android", "apple", "google", "ios", "amazon", "fireos"]
stars: 180
forks: 38
openIssues: 2
closedIssues: 115
watchers: 1
contributors: 22
recentReleases: 0
createdAt: "2025-08-12T10:53:56Z"
lastCommitAt: "2026-12-29T00:14:12Z"
lastReleaseAt: "2025-10-20T13:19:04Z"
status: "thriving"
tags: ["funded"]
healthScore: 99
undervaluedScore: 46
maintainers: ["github-actions[bot]", "hyochan", "thefavey"]
openGraphImageUrl: "https://opengraph.githubassets.com/547e3ceeadf14d482a438fb23c69d7428cb5628b635c569d21fc73b2aedfb108/hyodotdev/openiap"
fundingLinks: ["GITHUB:https://github.com/hyodotdev", "CUSTOM:https://www.paypal.me/dooboolab"]
discussionCount: 19
---

# OpenIAP

---

OpenIAP is two protocols for in-app purchases across platforms, frameworks, and emerging technologies: the Client Protocol for what an app calls, and the Commerce Protocol for what servers exchange.

## Overview

The two protocols standardize IAP implementations to reduce fragmentation and enable consistent behavior across every platform. The Client Protocol gives an app one purchase API whatever the store; the Commerce Protocol gives backends one contract for verification, entitlements, and subscription lifecycle events. This is especially critical in the AI coding era where standardized APIs enable better code generation.

## Protocols

The contracts every package and library implements live under `specs/`. They are publishable, implementation-independent, and never deployed as services:
