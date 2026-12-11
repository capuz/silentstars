---
repo: "iruzen-dono/workless"
name: "workless"
description: "Self-hosted workflow engine that records every step: which one failed, with which input, on which attempt - then retries from it, or replays the exact definition. Laravel API + Next.js builder."
readmeQualityOk: true
url: "https://github.com/iruzen-dono/workless"
language: "PHP"
languages: ["PHP", "TypeScript"]
languagePcts: [63, 31]
topics: ["dag", "laravel", "low-code", "make-alternative", "n8n-alternative", "nextjs", "open-source", "react-flow", "self-hosted", "webhooks"]
stars: 6
forks: 4
openIssues: 0
closedIssues: 86
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-07-09T06:05:27Z"
lastCommitAt: "2026-12-11T19:56:31Z"
lastReleaseAt: "2026-12-10T19:15:50Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 73
maintainers: ["iruzen-dono", "UnoriginalDude14", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1294695901/dcd02562-63cb-44bd-bd33-9e3378d304fc"
discussionCount: 0
---

# Workless

**A self-hosted workflow engine that records every step — not just the last one.**

Most automation tools tell you a run failed. Workless tells you *which* step,
with which input, on which attempt, and then lets you retry from that step
instead of replaying the whole workflow and re-sending the emails that already
went out.

Built as a real engine first: a DAG dispatcher with per-step retry, error
branches, concurrency caps, signed webhooks and an HTTP API of 71 routes. The
visual builder and dashboard are a Next.js app on top of that API.

**A recorded run, not a mock-up:** log in, open a workflow, watch a run, read its
execution, then the analytics for the week — taken from the demo workspace
`php artisan workless:demo` creates.

---

## Status

Everything below is covered by the test suite, not by a mock-up.
