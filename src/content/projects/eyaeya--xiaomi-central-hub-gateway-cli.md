---
repo: "eyaeya/xiaomi-central-hub-gateway-cli"
name: "xiaomi-central-hub-gateway-cli"
description: "xgg · Xiaomi Mijia cloud direct control × hub automation dual-stack comprehensive CLI. Drive your Mijia devices and gateways with AI Agents such as Codex, Claude, OpenClaw, and Hermes, and control, write, and troubleshoot smart home automation flows in natural language."
originalDescription: "xgg · 小米米家云端直控 × 中枢自动化 双栈全面 CLI —— 用 Codex / Claude / OpenClaw / Hermes 等 AI Agent 驱动你的米家设备和网关，以自然语言方式控制、编写、排查智能家居自动化流程。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/eyaeya/xiaomi-central-hub-gateway-cli"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [65, 35]
stars: 134
forks: 8
openIssues: 0
closedIssues: 105
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-05-31T10:25:07Z"
lastCommitAt: "2026-12-12T18:48:13Z"
lastReleaseAt: "2026-10-15T05:55:35Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 93
undervaluedScore: 31
maintainers: ["eyaeya"]
openGraphImageUrl: "https://opengraph.githubassets.com/e8e1b131ee14c1fea103f40f6e45384568cff1d6bccb918934984f0adbb42551/eyaeya/xiaomi-central-hub-gateway-cli"
---

# xgg · Mijia Cloud Direct Control × Hub Automation

> Use Codex, Claude, or other Agent tools to operate Mijia devices directly, log in to the hub autonomously, and call this project's audited, modeled gateway capabilities to write and verify automations.

## Core Advantages

- **Bidirectional cloud and hub integration**: After authorizing via Mijia QR code scan, read and write devices directly and obtain the hub login code autonomously. Verify results from both cloud device state and hub rule logs, with explicit direct-read sources for device recovery.
- **Designed natively for Agents**: Outputs stable, parseable JSON by default, and error messages provide actionable next-step hints. The npm package also ships a self-contained Skill so Agents such as Codex and Claude can directly understand and operate the rule graph.
- **Covers advanced rule-graph capabilities**: Models 25 executable node types plus `nop`, supporting event and data pins, global/local variables, expressions, time conditions, state retention, loops, counting, and device actions. Not limited to ordinary Mijia automation templates.
