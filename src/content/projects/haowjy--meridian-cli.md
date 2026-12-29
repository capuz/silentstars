---
repo: "haowjy/meridian-cli"
name: "meridian-cli"
description: "text is qi for llms"
readmeQualityOk: true
url: "https://github.com/haowjy/meridian-cli"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [57, 35]
stars: 30
forks: 3
openIssues: 258
closedIssues: 434
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-02-25T08:34:20Z"
lastCommitAt: "2026-12-29T22:53:01Z"
lastReleaseAt: "2026-10-28T19:06:33Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 92
undervaluedScore: 54
maintainers: ["haowjy", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9ca9b399dc654a6d2e717149cf9739eae6c2e2ecd9d1577a534f32d61785152f/haowjy/meridian-cli"
---

# meridian-cli

Let coding harnesses call each other. meridian-cli lets agents running in Claude Code, Codex CLI, OpenCode, Pi and Antigravity (`agy`) spawn named specialist agents in the other harnesses, each with the model, cost, and tool environment you configured.

It is for people who already use more than one AI coding CLI and want one team of agents instead of separate chat sessions.

> **Early development.** meridian-cli is not stable. Expect breaking changes in any release. If you need a stable workflow, this project is not ready for you yet.

## Why

Good agentic coding is an allocation problem. Some tasks need the strongest model you have; some need cheap, parallel throughput; some need a specific harness feature such as sandboxing, tool behavior, context handling, or integrations.

Without meridian-cli, those choices are trapped inside separate CLIs. Switching harnesses means manually copying context between sessions and hoping the next agent understands what happened.
