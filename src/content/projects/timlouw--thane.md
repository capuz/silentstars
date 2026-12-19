---
repo: "timlouw/thane"
name: "thane"
description: "The fastest frontend framework"
readmeQualityOk: true
url: "https://github.com/timlouw/thane"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [89]
stars: 13
forks: 2
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2026-02-03T21:16:25Z"
lastCommitAt: "2026-12-19T01:04:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 55
maintainers: ["timlouw"]
openGraphImageUrl: "https://opengraph.githubassets.com/4c14176952490112edc8e09ef2e8b7ccd2f315a15ae885eebd980381abf7f79b/timlouw/thane"
---

# Thane

### If it builds, it updates

**The compile-time component framework · Zero virtual DOM · About 1 KB for a counter**

A reactive mistake usually builds, runs, and shows a page that is right until the state changes.<br/>
Thane's build **refuses the mistakes it can read**, each with a code and the line to write instead,<br/>
and compiles the rest into **plain DOM code**: template cloning, direct DOM navigation<br/>
and fine-grained signal subscriptions, so the browser does the least work it can.

[Quick Start](#-quick-start) · [Developer Docs](https://github.com/timlouw/thane/blob/HEAD/docs/README.md) · [How Thane Compares](https://github.com/timlouw/thane/blob/HEAD/docs/comparison.md) · [Thane for Agents](https://github.com/timlouw/thane/blob/HEAD/docs/thane-for-agents.md) · [Contributing](https://github.com/timlouw/thane/blob/HEAD/docs/contributing/README.md)

---

## ✅ If it builds, it updates

A value worked out once from a signal shows the right number, and never changes again. In Thane it does not
build:
