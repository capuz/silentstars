---
repo: "ShuaixinHuang/rea-aegis"
name: "rea-aegis"
description: "Release protection against REA and other reverse-engineering tools: audit exposure, harden artifacts, and verify integrity."
readmeQualityOk: true
url: "https://github.com/ShuaixinHuang/rea-aegis"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 9
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-11-14T07:03:44Z"
lastCommitAt: "2026-12-31T11:23:50Z"
lastReleaseAt: "2026-11-14T08:32:06Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 50
maintainers: ["ShuaixinHuang"]
openGraphImageUrl: "https://opengraph.githubassets.com/9a82e7dd2b58810ab59f366bc7f0ef9bc75e86304b7bcac80abb0beefde87829/ShuaixinHuang/rea-aegis"
---

# REAegis

**Find accidental source and secret exposure before you ship.**

REAegis is a Python CLI for auditing release directories, ZIP archives and Electron ASAR packages. It flags embedded source maps, private-key markers and credential candidates, and can verify the integrity of a separate release copy. It also supports authenticated code protection and server-held logic.

[中文说明](https://github.com/ShuaixinHuang/rea-aegis/blob/HEAD/docs/README.zh-CN.md) · [Try the demo](#reproduce-the-demo) · [Threat model](https://github.com/ShuaixinHuang/rea-aegis/blob/HEAD/SECURITY.md)

## Why

A bundled source map can carry your original TypeScript even when the application ships minified JavaScript. A release directory can also accidentally include environment files, private-key material, or debug sidecars.

REAegis makes those observations explicit and provides a small, reviewable hardening workflow:

```text
audit release → choose removals → create a separate copy → pin receipt → verify
```
