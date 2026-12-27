---
repo: "mfittko/dev-loops"
name: "dev-loops"
description: "Shared AI agent workflow infrastructure for reusable local and remote development loops"
readmeQualityOk: true
url: "https://github.com/mfittko/dev-loops"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [99]
stars: 19
forks: 3
openIssues: 41
closedIssues: 2404
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-05-13T07:25:52Z"
lastCommitAt: "2026-12-27T16:35:20Z"
lastReleaseAt: "2026-06-24T13:46:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 51
maintainers: ["mfittko", "mfittko-bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/11c36097431e783bd869bc897b5e720298c4d90ad4ab8bbebe5f208e5c921abc/mfittko/dev-loops"
---

# dev-loops

dev-loops ships reviewed, tested PRs with the highest autonomy that is still safe. Deterministic gates and a judge decide; humans decide only what tooling cannot, or what the repo requires.

Turn a GitHub issue into a merged PR autonomously, up to a human-approval checkpoint.

**Harness-agnostic by design.** The same dev loop runs three ways over one shared core (`packages/core`): as a **Claude Code plugin**, as a **Pi extension**, and as a standalone **CLI**. Routing, gates, and phases are defined once in the core; the plugin and extension are thin integrations over that shared workflow.

## What is a dev loop?

A dev loop takes a GitHub issue through seven lifecycle phases — from intake to merge — with deterministic routing, self-correcting review gates, and autonomous execution until a human approves. The phase is always consultable from the deterministic state model in `packages/core/src/loop/lifecycle-state.mjs`.
