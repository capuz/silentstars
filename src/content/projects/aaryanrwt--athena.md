---
repo: "aaryanrwt/athena"
name: "athena"
description: "Local-first CLI and MCP server across 14 languages that catches breaking API changes, traces affected callers, selects impacted tests, applies safe fixes or bounded AI repair and verifies changes fail-closed with bit-exact rollback."
readmeQualityOk: true
url: "https://github.com/aaryanrwt/athena"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["blast-radius", "breaking-changes", "developer-tools", "mcp", "model-context-protocol", "static-analysis", "ast", "code-graph", "git", "mcp-server"]
stars: 32
forks: 11
openIssues: 11
closedIssues: 10
watchers: 0
contributors: 9
recentReleases: 10
createdAt: "2026-10-16T20:36:43Z"
lastCommitAt: "2026-12-16T14:41:51Z"
lastReleaseAt: "2026-12-15T21:20:52Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "funded", "release_machine"]
healthScore: 87
undervaluedScore: 44
maintainers: ["aaryanrwt", "github-actions[bot]", "atom2558"]
openGraphImageUrl: "https://opengraph.githubassets.com/3a3d4356aed1ec81520b3f1b0fc3479adc74b60b34588344485fd48333e3403a/aaryanrwt/athena"
fundingLinks: ["GITHUB:https://github.com/aaryanrwt"]
---

## Demo

## Table of Contents

- [Overview](#overview)
- [Built for AI Coding Agents](#built-for-ai-coding-agents)
- [Why Not Just Use Another Tool?](#why-not-just-use-another-tool)
- [Installation](#installation)
- [Quick Start](#quick-start)
- [How It Works](#how-it-works)
- [CI Integration](#ci-integration)
- [Documentation](#documentation)
- [Contributing](#contributing)
- [License](#license)

## Overview

You rename one function. Your `git diff` is two lines. Three files away, production breaks.

```diff
# shop/pricing.py (looks harmless in code review)
- def get_price(item: str, qty: int) -> float:
+ def fetch_price(item: str, qty: int) -> float:
```

```text
# shop/cart.py (never opened, broken at runtime)
ImportError: cannot import name 'get_price' from 'shop.pricing'
```
