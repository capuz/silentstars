---
repo: "2AMLogic/llm-monitor"
name: "llm-monitor"
description: "macOS menu bar widget to monitor Claude AI usage"
readmeQualityOk: true
url: "https://github.com/2AMLogic/llm-monitor"
language: "Shell"
languages: ["Shell"]
languagePcts: [84]
stars: 23
forks: 4
openIssues: 4
closedIssues: 168
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2025-12-09T18:13:33Z"
lastCommitAt: "2026-12-25T10:58:40Z"
lastReleaseAt: "2026-02-13T20:09:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 63
maintainers: ["loom-fleet-dispatch[bot]", "rjwalters"]
openGraphImageUrl: "https://opengraph.githubassets.com/6c27bba856267d159bf24d1f1c3af6960648a2ee480c797e97357bdd1e127207/2AMLogic/llm-monitor"
---

# LLM Monitor

Monitor your LLM subscription usage (**Claude**, **OpenAI Codex**, and **z.ai
GLM Coding Plan** accounts, one or many) from a macOS menu-bar widget, or
headless on Linux. It surfaces quota, reset times, and usage trends without
leaving your menu bar. Formerly **Claude Monitor**.

## Why?

Anthropic doesn't expose a documented public API for checking consumer
subscription usage (Pro/Max). The web dashboard at
https://claude.ai/settings/usage shows your limits but has no programmatic
equivalent.

LLM Monitor calls the same internal endpoints that Claude Code uses, using
OAuth tokens you provide, and renders the data locally on your Mac.
