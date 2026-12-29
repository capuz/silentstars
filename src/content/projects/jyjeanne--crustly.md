---
repo: "jyjeanne/crustly"
name: "crustly"
description: "A blazingly fast, privacy first (work with local LLMs), memory-efficient terminal-based AI coding assistant written in Rust"
readmeQualityOk: true
url: "https://github.com/jyjeanne/crustly"
homepage: "https://crates.io/crates/crustly"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["agentic-ai", "ai", "llm", "tui", "local-ai", "agentic-coding", "coding-agent", "local-llm", "rust"]
stars: 30
forks: 8
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 3
recentReleases: 2
createdAt: "2025-10-29T01:36:15Z"
lastCommitAt: "2026-12-29T17:38:21Z"
lastReleaseAt: "2026-12-26T08:49:57Z"
status: "thriving"
tags: ["funded"]
healthScore: 90
undervaluedScore: 63
maintainers: ["claude", "jyjeanne", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/614aac4c153b5dacbb4eec5304862e30e8e4db3222e3a44907200077a3d61511/jyjeanne/crustly"
fundingLinks: ["LIBERAPAY:https://liberapay.com/jyjeanne", "BUY_ME_A_COFFEE:https://buymeacoffee.com/jyjeanne", "THANKS_DEV:https://thanks.dev/u/gh/jyjeanne"]
---

Use a cloud model, or keep everything on your machine with Ollama, Strata, LM Studio or llama.cpp.

Crustly reads your code, edits files and runs commands from a chat in your
terminal, and asks before doing anything risky.

- **See and control everything:** one row per tool call, a diff before each write, approvals you cannot give by accident.
- **Think first:** [`/ask`](https://github.com/jyjeanne/crustly/blob/HEAD/docs/guides/ASK_CODE_GUIDE.md) cannot change anything, and [`/architect`](https://github.com/jyjeanne/crustly/blob/HEAD/docs/guides/ARCHITECT_GUIDE.md) proposes a design you review.
- **Trust the result:** Crustly [runs your project's checks](https://github.com/jyjeanne/crustly/blob/HEAD/docs/guides/VERIFICATION_GUIDE.md) itself, and [`/git undo`](https://github.com/jyjeanne/crustly/blob/HEAD/docs/guides/GIT_GUIDE.md) takes a task back.
- **Local models are first-class:** small context windows, slow generation and downloads are all handled.

> **Status:** the project is under active development, and not yet
> production-ready.

## Quick start

### 1. Install

**Prebuilt binary**, with Ollama support and no compiler needed:
