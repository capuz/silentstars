---
repo: "rostmanrk/playwright-orchestrator"
name: "playwright-orchestrator"
description: "Library to orchestrate your playwright tests"
readmeQualityOk: true
url: "https://github.com/rostmanrk/playwright-orchestrator"
homepage: "https://rostmanrk.github.io/playwright-orchestrator/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["e2e", "e2e-testing", "test-orchestration", "playwright"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 9
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-01-14T17:17:07Z"
lastCommitAt: "2026-12-14T19:53:07Z"
lastReleaseAt: "2026-03-21T00:10:49Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 86
maintainers: ["rostmanrk", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/347f873850c3a3ae763f3a9948893dd9d88809702bf9c58095ade496440e9651/rostmanrk/playwright-orchestrator"
discussionCount: 1
---

# Playwright Orchestrator

A distributed, queue-based test runner for Playwright — replaces static sharding with dynamic worker scheduling.

**[📖 Documentation](https://rostmanrk.github.io/playwright-orchestrator/)** · [Getting started](https://rostmanrk.github.io/playwright-orchestrator/guide/getting-started) · [Commands](https://rostmanrk.github.io/playwright-orchestrator/guide/cli) · [Storage adapters](https://rostmanrk.github.io/playwright-orchestrator/guide/adapters) · [Migration guide](https://rostmanrk.github.io/playwright-orchestrator/guide/migration)

## The Problem

Playwright's `--shard` assigns tests to shards before execution starts. The assignment is fixed: if one shard draws the slow tests, it runs long while the others finish and sit idle. You can't rebalance mid-run, you can't retry just the failures without re-running the whole shard, and there's no history to learn from.

Playwright Orchestrator replaces pre-assignment with a shared queue. Workers pull tests at runtime — fast workers pick up more work automatically. Slow tests, flaky tests, and machine variance stop blocking your CI.
