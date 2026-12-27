---
repo: "decrypthub/WebDecryptHub"
name: "WebDecryptHub"
description: "Browser forensics and reverse-engineering MCP / CLI runtime for AI Agents"
originalDescription: "面向 AI Agent 的浏览器取证与逆向分析 MCP / CLI 运行时"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/decrypthub/WebDecryptHub"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 16
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-10-21T06:19:16Z"
lastCommitAt: "2026-12-27T16:43:01Z"
lastReleaseAt: "2026-12-16T09:33:36Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 47
maintainers: ["taisuii"]
openGraphImageUrl: "https://opengraph.githubassets.com/32c26e0d99cbaea8699410c7a753d09e8e5aa0e09e59b0b9bd1043ffd6b8f87d/decrypthub/WebDecryptHub"
---

# WebDecryptHub (WDH)

**Chinese** | [English](https://github.com/decrypthub/WebDecryptHub/blob/HEAD/README.en.md)

A browser forensics and reverse-engineering MCP / CLI runtime for **AI Agents**. It hands browser control, full packet capture, call-stack tracing, source search, real breakpoint debugging, and fingerprinting/anti-debugging observation directly to clients such as Claude Code, Codex, and Cursor.

## What it can do

- **Browser control and full packet capture**: open, switch, and refresh tabs; read page snapshots and challenge-page state; operate forms and export HAR.
- **On-demand debugger loading**: use `discover_tools` (group: `debugger`) to enable script search, breakpoints, step/resume, call stacks, and `get_request_initiator` initiator-stack tracing.
- **Fingerprinting and anti-debugging observation**: observe, on demand, the fingerprinting APIs a site reads and its anti-debugging behavior.
- **Built-in analysis skill**: ships with [`skill/web-reverse/SKILL.md`](https://github.com/decrypthub/WebDecryptHub/blob/HEAD/skill/web-reverse/SKILL.md), which can be used with `wdh mcp` to provide a standard web reverse-engineering workflow.
