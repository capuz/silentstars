---
repo: "Clahen86/ha-database-doctor"
name: "ha-database-doctor"
description: "Keeps your Home Assistant database small and correct – see what fills it, clean up safely, fix wrong energy numbers."
readmeQualityOk: true
url: "https://github.com/Clahen86/ha-database-doctor"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [52, 48]
topics: ["database", "energy", "hacs", "hacs-integration", "home-assistant", "home-assistant-integration", "homeassistant", "recorder"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 5
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-11-05T10:57:32Z"
lastCommitAt: "2026-12-19T09:30:33Z"
lastReleaseAt: "2026-11-16T20:42:59Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 88
undervaluedScore: 60
maintainers: ["Clahen86"]
openGraphImageUrl: "https://opengraph.githubassets.com/46af09e65bab7782a20fedb9cd41d1cfdc37578d76a4973d25f8d44e6c3539ee/Clahen86/ha-database-doctor"
fundingLinks: ["KO_FI:https://ko-fi.com/clahen86"]
---

# Database Doctor

**Keeps your Home Assistant database small and correct: see what fills it – every entity, not just energy – clean up safely, and keep it from growing back. Plus wrong numbers in the energy dashboard fixed with one tap.**

> Called *Energy Doctor* before 0.8.

[English](#english) · [Dansk](#dansk)

## English

Home Assistant records everything, and two things go wrong over time: a meter that resets or drops out puts absurd numbers in the energy dashboard, and the database keeps growing until Home Assistant starts and backs up slowly. Database Doctor adds a panel to the sidebar that finds both, explains them in plain words and fixes them – only with Home Assistant's own functions, and nothing that something uses is ever touched.
