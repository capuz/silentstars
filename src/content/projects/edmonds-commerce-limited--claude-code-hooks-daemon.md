---
repo: "Edmonds-Commerce-Limited/claude-code-hooks-daemon"
name: "claude-code-hooks-daemon"
description: "Daemon-based hooks system for Claude Code with lazy startup, auto-shutdown, and project-level handler extensibility"
readmeQualityOk: true
url: "https://github.com/Edmonds-Commerce-Limited/claude-code-hooks-daemon"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["anthropic", "claude", "claude-code", "claude-code-extension", "claude-code-hooks", "claude-code-plugin", "claude-hooks", "cli-tools", "developer-tools", "python"]
stars: 5
forks: 0
openIssues: 506
closedIssues: 282
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-01-15T11:10:53Z"
lastCommitAt: "2026-12-26T20:49:04Z"
lastReleaseAt: "2026-02-11T10:32:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 64
maintainers: ["LTSCommerce", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c013779b5f0a211e58f89e5917a0e3389bef3317ae8b054d2a3cec6b4cab803d/Edmonds-Commerce-Limited/claude-code-hooks-daemon"
---

# Claude Code Hooks Daemon

*~265,000 lines of source, ~535,000 lines of tests — the test tree is 2.0× the size of the thing it tests.*

Maintained by [Edmonds Commerce](https://edmondscommerce.co.uk). Logo, palette and usage rules: [brand guide](https://github.com/Edmonds-Commerce-Limited/claude-code-hooks-daemon/blob/HEAD/docs/brand/README.md).

**Deterministic guardrails for coding agents — policy enforcement and quality gates, evaluated on every tool call before it runs.**

A long-running Python daemon that Claude Code's hook events are forwarded to
over a Unix socket. Instead of one script per hook, you register one thin
forwarder per event once, and every rule after that is a Python handler class —
blocking, advisory or context-injecting — that the daemon dispatches by
priority. Handlers are hot-reloaded by restarting the daemon, not by restarting
your session, so you can write and test a hook with Claude Code while Claude
Code is using it.

Ships with a large set of built-in handlers (destructive-command blocking,
TDD enforcement, QA-suppression and security-antipattern detection across 11
languages, plan/journal workflow QA, status line), all opt-in via one YAML file.
