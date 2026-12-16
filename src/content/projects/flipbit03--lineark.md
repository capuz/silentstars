---
repo: "flipbit03/lineark"
name: "lineark"
description: "Unofficial Linear CLI, for humans and coding agents"
readmeQualityOk: true
url: "https://github.com/flipbit03/lineark"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["issue-tracker", "linear", "sdk", "agents", "cli"]
stars: 57
forks: 4
openIssues: 6
closedIssues: 127
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-02-11T16:56:41Z"
lastCommitAt: "2026-12-16T14:44:07Z"
lastReleaseAt: "2026-02-14T19:22:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 41
maintainers: ["flipbit03", "webbrain-one"]
openGraphImageUrl: "https://opengraph.githubassets.com/6733bb5ecec8a0c2c693fae54c09f06bdb8cdc9cb24f1ae75b15740f4d886867/flipbit03/lineark"
---

# lineark

Unofficial [Linear](https://linear.app/) CLI and Rust SDK, for humans and coding agents.

## Why lineark?

I was using the Linear MCP server for agentic coding and found it ate ~13,000 tokens just to describe its tools, before doing anything useful.

So I built a CLI for Linear. The agent calls it via its shell tool, and when it needs to know what commands exist, it runs `lineark usage` and gets the full command reference in **under 2,000 tokens**.

A nice side effect is that I now have a proper Linear CLI for personal scripts and quick lookups.

It's also a standalone **Rust SDK** ([lineark-sdk](https://crates.io/crates/lineark-sdk)) that covers the whole Linear API (every query and mutation, typed) if you want to build your own Linear integrations.

## Quick start

### Install

```sh
curl -fsSL https://raw.githubusercontent.com/flipbit03/lineark/main/install.sh | sh
```

Or via cargo: `cargo install lineark`

To update to the latest version: `lineark self update`

### Set up your AI agent

Add these lines to your agent's context file (`CLAUDE.md`, `.cursorrules`, system prompt, etc.):
