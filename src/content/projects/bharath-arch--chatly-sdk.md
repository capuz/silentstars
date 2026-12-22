---
repo: "bharath-arch/chatly-sdk"
name: "chatly-sdk"
description: "Work In progress end-to-end encrypted chat SDK with WhatsApp-style features."
readmeQualityOk: true
url: "https://github.com/bharath-arch/chatly-sdk"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
stars: 7
forks: 0
openIssues: 7
closedIssues: 18
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2025-11-18T19:32:08Z"
lastCommitAt: "2026-12-22T20:23:50Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 92
undervaluedScore: 73
maintainers: ["claude", "bharath-arch"]
openGraphImageUrl: "https://opengraph.githubassets.com/1f172802d5bb31fe3fb16fcaae171702aafc9672bac89406e6264cd18ccc5899/bharath-arch/chatly-sdk"
---

# 🔐 Chatly SDK

Encrypted chat SDK (beta) with WhatsApp-style features, event-driven architecture, and automatic reconnection.

> **Warning**
>
> **Beta: not yet safe for sensitive data.** Chatly 2.x is under active development and has known security issues that are being fixed for v3.0:
> group keys are derived from the group ID ([#4](https://github.com/bharath-arch/chatly-sdk/issues/4)),
> private keys are persisted through the user store (fixed in the v3.0 code on this branch, see the [migration guide](https://github.com/bharath-arch/chatly-sdk/blob/HEAD/docs/migration-v2-to-v3.md)),
> and there is no reference server or connection authentication yet ([#13](https://github.com/bharath-arch/chatly-sdk/issues/13), [#14](https://github.com/bharath-arch/chatly-sdk/issues/14)).
> Until these are fixed and the crypto has had an external review, do not treat messages as end-to-end encrypted.
> See the [roadmap](https://github.com/bharath-arch/chatly-sdk/issues/24) and the [threat model](https://github.com/bharath-arch/chatly-sdk/blob/HEAD/SECURITY.md#threat-model). To report a vulnerability, see [SECURITY.md](https://github.com/bharath-arch/chatly-sdk/blob/HEAD/SECURITY.md).
