---
repo: "slopvac/slopvac"
name: "slopvac"
description: "Deterministic linter for AI writing patterns and documentation quality."
readmeQualityOk: true
url: "https://github.com/slopvac/slopvac"
homepage: "http://slopvac.github.io/slopvac/"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [74, 25]
topics: ["ai-writing", "cli", "documentation", "linter", "prose-linting", "python", "technical-writing", "vale"]
stars: 17
forks: 1
openIssues: 10
closedIssues: 4
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-07-27T10:53:06Z"
lastCommitAt: "2026-12-24T10:16:36Z"
lastReleaseAt: "2026-09-09T14:55:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 40
maintainers: ["srobroek", "sjorsr-release-bot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4b68fa06cfa4875006ade880defb1183685b7a09692c35be27a962db9c2a50f6/slopvac/slopvac"
---

# slopvac

[Install](#install) · [Quick start](#quick-start) · [What it checks](#what-it-checks) ·
[Agent setup](#agent-setup) · [CI](#ci-integration) · [Plugins](#plugins) ·
[Upgrade from 2.x](#upgrade-from-2x) · [Reference](https://slopvac.github.io/slopvac/)

`slopvac` lints prose and source comments. Its rules cover AI writing patterns and general prose
quality, including documentation discipline and technical-writing constraints. Use it on
AI-generated documentation, PR descriptions, Markdown, and comments in supported source files.

Coding agents use the CLI to inspect findings and apply fixes. The same checks run in pre-commit,
CI, and editors.

slopvac is one native binary. The core needs no Vale. Markdown, MDX, and HTML need no Python. RST
may need a Python runtime for its bundled docutils adapter. A plugin can need its own runtime.

## Install

slopvac 3.0 is still a release candidate, so every example here pins the newest published
candidate, `3.0.0rc9`. The pin moves with each new candidate. Once 3.0.0 ships, drop
the pin and install the plain package name.
