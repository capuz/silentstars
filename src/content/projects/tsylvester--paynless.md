---
repo: "tsylvester/paynless"
name: "paynless"
description: "Paynless | Build Better Software Faster"
readmeQualityOk: true
url: "https://github.com/tsylvester/paynless"
homepage: "https://paynless.app"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["bolt-new", "boltnew", "chatgpt", "claude-ai", "copilot", "cursor", "gemini", "lovable", "lovable-dev"]
stars: 80
forks: 23
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 3
recentReleases: 2
createdAt: "2025-03-31T01:33:22Z"
lastCommitAt: "2026-12-29T22:03:27Z"
lastReleaseAt: "2026-12-29T21:41:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 52
maintainers: ["tsylvester"]
openGraphImageUrl: "https://opengraph.githubassets.com/1552074f0f334e510c75a3a127fef94fc2f7969fcfab8cd72bea1570738eafe1/tsylvester/paynless"
---

# Paynless (`@paynless/harness`)

A standalone, SemVer-versioned, development-only agent instruction, orchestration, and verification harness for **Rust and TypeScript** repositories: one source-of-truth instruction set, a planning flow that turns a concept into milestones, an orchestrated build flow that turns milestones into tested, committed code, role prompts and subagents for every step, specification hygiene linting, and hooks that hold each agent to its role's files and allowlisted terminal commands.

Install it into any new or existing repo via `npx @paynless/harness@<version>` (or an offline GitHub Release tarball) with zero runtime dependencies and zero `package.json`, `node_modules/`, or `Cargo.toml` entries required in Rust repositories. The same rules apply whether the agent runs in Claude Code, Codex, GitHub Copilot, Cursor, Windsurf, or Devin.

## What it's for

Coding agents are strong at instantiating a well-specified shape and weak at inventing structure on the fly. This repo leans into that split:
