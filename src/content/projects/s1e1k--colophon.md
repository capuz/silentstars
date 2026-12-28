---
repo: "S1e1K/colophon"
name: "colophon"
description: "Offline release auditing for static sites. Verify ZIPs against SHA-256 manifests, trace affected pages and check visible row order across filter changes and viewports."
readmeQualityOk: true
url: "https://github.com/S1e1K/colophon"
homepage: "https://kexiangxiong.com/zh/works/colophon"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["agent-skills", "link-checker", "python", "quality-assurance", "static-site"]
stars: 1
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-19T23:21:26Z"
lastCommitAt: "2026-12-21T16:10:30Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 22
maintainers: ["S1e1K"]
openGraphImageUrl: "https://opengraph.githubassets.com/4713116ac57f2afb601c0339bbe6a831fbcab1dca5b68c52d96cb5d7f6cbf1c4/S1e1K/colophon"
promoted: true
---

# Colophon

[中文](https://github.com/S1e1K/colophon/blob/HEAD/README.zh-CN.md) · [Checks and limits](https://github.com/S1e1K/colophon/blob/HEAD/docs/checks.md) · [Skill](https://github.com/S1e1K/colophon/blob/HEAD/skills/colophon/SKILL.md)

**Static release auditing and ordered list regression**

Verify SHA-256 manifests, trace affected pages and compare visible rows in order across filter transitions and restoration.

[Ordered rows and test plans](https://github.com/S1e1K/colophon/blob/HEAD/skills/colophon/references/browser.md#check-a-reversible-filter)

## Two viewports · Correct counts, wrong order

In a [browser regression test](https://github.com/S1e1K/colophon/blob/HEAD/tests/test_browser.py) at 390 and 1366 pixels, the filter and item count recovered but two rows returned in reverse order. Both viewports flagged the mismatch without including row text in the report.
