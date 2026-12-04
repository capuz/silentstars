---
repo: "sh3lan93/mobile-automator"
name: "mobile-automator"
description: "The intelligent mobile QA extension that learns your app and writes tests for you."
readmeQualityOk: true
url: "https://github.com/sh3lan93/mobile-automator"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [93]
topics: ["mobile-qa", "mobile-test-automation"]
stars: 7
forks: 1
openIssues: 19
closedIssues: 173
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-02-10T14:59:04Z"
lastCommitAt: "2026-12-04T20:24:46Z"
lastReleaseAt: "2026-03-27T16:44:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 97
undervaluedScore: 67
maintainers: ["sh3lan93"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1154586187/4008f174-fc4d-4d16-bfb0-a76591433d05"
---

# 🚀 Mobile Automator

> **Turn your AI coding agent into a mobile QA engineer.**

`mauto` is a host-agnostic CLI that lets **any** AI coding agent author and run UI tests on a real device or emulator. The agent decides *what* to do; `mauto` does it — tap, type, swipe, assert — through [mobile-mcp](https://github.com/mobile-next/mobile-mcp). Tests are plain JSON scenarios, **platform-agnostic** by default, so the same scenario runs on Android and iOS.

Claude Code, Cursor, Gemini CLI, GitHub Copilot, and OpenAI Agents all have one-command setup via `mauto init --agent <claude|cursor|gemini|copilot|agents|all>`, which installs native Agent Skills into each host's skills directory (claude and cursor also get slash-commands/rules and the `mauto` MCP entry); any other MCP-capable agent connects via the `mauto mcp` prompts server. See [Using another agent](#-using-another-agent).

---

## ⏱️ Quick start (5 minutes)

**You need:** Node ≥ 22.12 · an AI coding agent · a running emulator/simulator or a connected device.
