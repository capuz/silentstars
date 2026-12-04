---
repo: "mahmoudimus/simba"
name: "simba"
description: "Simba - Remember! Remember Who You ARE! A state-of-the-art unified memory + reasoning plugin for Claude Code, Codex, and pi"
readmeQualityOk: true
url: "https://github.com/mahmoudimus/simba"
homepage: "https://mahmoudimus.com"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ai-memory", "claude-code", "codex", "rlm", "pi-coding-agent", "ai-reasoning", "automated-reasoning", "neuro-symbolic-ai", "neurosymbolic", "souffle"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-02-06T04:52:45Z"
lastCommitAt: "2026-12-04T20:26:45Z"
lastReleaseAt: "2026-06-13T17:06:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 84
undervaluedScore: 58
maintainers: ["mahmoudimus"]
openGraphImageUrl: "https://opengraph.githubassets.com/32bcd8382b38cdddfc24690350009e535488348943428da29da0595245d0dafe/mahmoudimus/simba"
---

# Simba

> *"Remember who you are."* — Mufasa

A unified memory + reasoning plugin for **Claude Code**, **Codex**, and **[pi](https://github.com/earendil-works/pi)** — the local-first coding agent. It combines semantic memory, CLAUDE.md rule enforcement, neuro-symbolic logic (Z3 + Datalog), project-aware search, and **RLM lossless transcript recall** into a single pure-Python package — with full hook integration and native skills across all three runtimes.

## Quick Start

```bash
# Install (editable — picks up source changes immediately)
uv tool install -e /path/to/simba

# Register hooks in Claude Code
simba install

# Done. Start a Claude Code session and everything auto-starts.
```

## Installation

### Prerequisites

- Python 3.12+
- [uv](https://docs.astral.sh/uv/) for dependency management

### Install from source (editable)

Recommended during development. Source changes take effect immediately.

```bash
git clone git@github.com:mahmoudimus/simba.git
cd simba
uv tool install -e .
```

The `simba` binary is installed to `~/.local/bin/simba` (ensure this is on your PATH).
