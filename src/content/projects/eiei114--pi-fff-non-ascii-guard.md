---
repo: "eiei114/pi-fff-non-ascii-guard"
name: "pi-fff-non-ascii-guard"
description: "Pi extension that detects and renames non-ASCII filenames before fff-core can panic on UTF-8 byte boundaries."
readmeQualityOk: true
url: "https://github.com/eiei114/pi-fff-non-ascii-guard"
homepage: "https://www.npmjs.com/package/pi-fff-non-ascii-guard"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [80, 20]
topics: ["developer-tools", "filename", "pi-coding-agent", "pi-extension", "pi-package", "typescript", "utf-8", "fff-core"]
stars: 6
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-05-25T21:06:27Z"
lastCommitAt: "2026-12-28T16:12:33Z"
lastReleaseAt: "2026-07-04T11:18:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 77
undervaluedScore: 45
maintainers: ["eiei114", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ef140339030f0d9e3adade4bbf89f060040befaf69918e705c960ad3f88190cc/eiei114/pi-fff-non-ascii-guard"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/ekawano114m"]
---

# pi-fff-non-ascii-guard

> Pi extension that prevents `fff-core` panics caused by non-ASCII filenames.

See the [Roadmap](https://github.com/eiei114/pi-fff-non-ascii-guard/blob/HEAD/ROADMAP.md) for the maintenance direction and planned work.

## What this is

A Pi extension that detects and renames non-ASCII filenames before `fff-core` can panic on UTF-8 byte boundaries. It scans your workspace on session start, warns about problematic filenames, and provides a tool to safely rename them to ASCII slugs.

## Problem

`fff-core` can panic when it slices UTF-8 paths at byte offsets that are not character boundaries — for example, paths containing Japanese characters:

```text
thread '<unnamed>' panicked at crates\fff-core\src\constraints.rs:73:13:
byte index 65 is not a char boundary
```

This extension prevents the known crash by keeping scanned filenames ASCII-safe.
