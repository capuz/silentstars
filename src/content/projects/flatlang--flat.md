---
repo: "FlatLang/Flat"
name: "Flat"
description: "Flat ecosystem monorepo"
readmeQualityOk: true
url: "https://github.com/FlatLang/Flat"
homepage: "https://flatlang.org"
language: "C"
languages: ["C", "Java"]
languagePcts: [47, 43]
topics: ["programming-language", "compiler", "language"]
stars: 6
forks: 0
openIssues: 301
closedIssues: 187
watchers: 3
contributors: 1
recentReleases: 0
createdAt: "2016-06-04T01:33:36Z"
lastCommitAt: "2026-12-18T12:30:00Z"
lastReleaseAt: "2023-06-04T23:04:16Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "under_pressure"]
healthScore: 69
undervaluedScore: 69
maintainers: ["BSteffaniak"]
openGraphImageUrl: "https://opengraph.githubassets.com/ce5914c9c8a48b85752e9e0059d0ac46d2452bf86fd980c20555c9fadb1e7555/FlatLang/Flat"
---

# FlatLang Monorepo

This repository is the FlatLang package monorepo.

All Flat packages in the local FlatLang workspace are organized under `packages/`.

## Layout

- `packages/Flat` - legacy Flat compiler package (this repo's original contents)
- `packages/*` - all other Flat packages imported as git subtrees

## Subtree Updates

Each package is tracked from its `master` branch and can be updated with:

```bash
git subtree pull --prefix packages/<PackageName> <repository> master
```

## Full dogfooding acceptance

Full dogfooding means ordinary Airship install/test/run workflows build and execute real production ES6/Node packages, including Airship and the Flat-written compiler themselves—not source-trimmed fixtures. Targeted, reviewed Core null-safety migrations at affected calls are permitted; this is the only exception to unchanged-production-Core acceptance. Strict nullable conversion policy remains unchanged: no global relaxation, trimmed substitutes, hidden Java fallback, or hand-appended generated entrypoint calls. Each migration requires valid/invalid cases and generated runtime evidence. An explicitly identified Java bootstrap seed is not self-hosting acceptance.
