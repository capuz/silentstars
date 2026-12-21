---
repo: "posit-dev/mcp-console"
name: "mcp-console"
description: "A sandboxed interactive data workbench for agents"
readmeQualityOk: true
url: "https://github.com/posit-dev/mcp-console"
homepage: "https://posit-dev.github.io/mcp-console/"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [72, 24]
stars: 87
forks: 8
openIssues: 10
closedIssues: 5
watchers: 1
contributors: 15
recentReleases: 1
createdAt: "2026-02-12T15:26:11Z"
lastCommitAt: "2026-12-21T13:53:24Z"
lastReleaseAt: "2026-11-22T19:27:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 84
undervaluedScore: 40
maintainers: ["t-kalinowski", "cpsievert"]
openGraphImageUrl: "https://opengraph.githubassets.com/94844cf93ef0612096466b8e7f0150695d311e6ac6c27f696d286b18c9c574a6/posit-dev/mcp-console"
---

# MCP Console

An interactive data workbench for AI agents.

Console gives agents a persistent, sandboxed environment for working with data in R, Python, and SQL.
It adapts the interactive facilities of these runtimes to the way agents work, including help systems, debuggers, graphics, and package management.

Agents can work in one language or move freely between them within a session, add packages as the analysis develops, and manage multiple sessions in parallel.
Console records the work as it unfolds, giving you a record of the code, results, plots, and the agent's notes.

MCP Console is a standalone binary written in Rust.
It works with MCP-compatible clients such as Codex, Claude Code, and Pi, as well as libraries and SDKs for building AI-powered applications.

**Development preview:** interfaces may change.
Console supports macOS, Linux, and Windows on x86-64 and ARM64.

## Quickstart

Install [uv](https://docs.astral.sh/uv/getting-started/installation/) and run the command for your client:

```sh
uvx mcp-console configure-client codex
# Or: uvx mcp-console configure-client claude
```

Restart your client after setup.
