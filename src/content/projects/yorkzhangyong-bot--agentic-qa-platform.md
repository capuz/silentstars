---
repo: "yorkzhangyong-bot/agentic-qa-platform"
name: "agentic-qa-platform"
description: "The safety layer for AI test healing: triage every failure first, so real bugs become issues and only genuine selector drift reaches a healer."
readmeQualityOk: true
url: "https://github.com/yorkzhangyong-bot/agentic-qa-platform"
language: "Shell"
languages: ["Shell", "Python"]
languagePcts: [66, 23]
topics: ["ai-testing", "github-actions", "playwright", "self-healing", "test-automation", "triage"]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-07T13:13:58Z"
lastCommitAt: "2026-12-14T19:53:17Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 47
maintainers: ["yorkzhangyong-bot"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1449370856/320f80aa-900e-41e9-a03b-4c28981f0046"
---

# agentic-qa-platform

**The safety layer for AI test healing: triage every failure first, so real bugs become issues and only genuine
selector drift reaches a healer.**

## Why

A healer's job is to make failing tests pass. When a test fails because the app is broken, a healer can still make
it pass, by changing the assertion, skipping the test or steering it around the bug, and the bug disappears from the
results. A planted-bug benchmark measured how often that happens:

- **Left alone** (no triage, its own prompt), Playwright's healer agent made the failing tests of all 14 planted
  bugs pass. Of the 40 tests the bugs broke, 27 had assertions changed, 3 were marked `fixme`, and 10 were rerouted
  or retargeted.
- **Behind this platform's triage and rules,** Playwright's healer and the platform's own healer scored the same:
  0 real bugs healed away, 12/12 selector-drift cases healed and verified, and 4/4 combined cases right. A combined
  case plants a real bug and a selector rename in the same commit: the healer must fix the selector while the bug is
  still reported as an issue.

Behind triage, no planted bug ever reached a healer, so neither healer could hide one.
