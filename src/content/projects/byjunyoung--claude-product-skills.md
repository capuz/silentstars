---
repo: "byjunyoung/claude-product-skills"
name: "claude-product-skills"
description: "Claude Code skills for designers and PMs — the Figma file you draw in and the spec beside it, not the codebase"
readmeQualityOk: true
url: "https://github.com/byjunyoung/claude-product-skills"
homepage: "https://www.linkedin.com/in/byjunyoung/"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [50, 48]
topics: ["claude-code", "claude-code-plugin", "claude-code-skills", "design-ops", "design-systems", "design-tokens", "figma", "figma-plugin", "prd", "product-management"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 3
createdAt: "2026-08-25T02:31:19Z"
lastCommitAt: "2026-12-18T05:42:40Z"
lastReleaseAt: "2026-10-20T00:37:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 60
maintainers: ["byjunyoung", "jun-xyz"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1345596608/e913cecb-2bcc-4792-82c0-ed706393f833"
---

# fig · pm — Claude Code skills for designers and PMs

[한국어](https://github.com/byjunyoung/claude-product-skills/blob/HEAD/README.ko.md) · **English**

Most Claude Code plugins are aimed at the codebase. These two are aimed at the work beside it — the Figma file you draw in, and the spec you write next to it. One repository, installed separately.

| Plugin | What it does |
|---|---|
| **fig** | Everything around drawing a screen — the to-draw list before, the audit and sync after |
| **pm** | Write and verify product specs, then draft, file and reconcile the tasks |

**You do not write any code to use these.** You type `/fig:lint` the way you already type anything else to Claude, and it answers in words. A command to run or a settings file to edit turns up here and there — hand either to Claude rather than typing it yourself, and it does it and tells you what it found.

**Install** — in a terminal, or hand the line to Claude:

```
claude plugin marketplace add byjunyoung/claude-product-skills && claude plugin install fig@byjunyoung
```

Add `pm@byjunyoung` the same way if you write specs. The rest of the setup is in [Getting started](#getting-started).
