---
repo: "kingchen95272025/magpie-agent-cursor-bridge-enhanced"
name: "magpie-agent-cursor-bridge-enhanced"
description: "[Grok Build (Cursor) Bridge Enhanced Edition] Works without a Grok Build subscription: Magpie Agent connects Magpie's models and routing groups to Grok Build (formerly Cursor), runs on macOS / Windows / Linux, and includes a built-in console and multitask subagents. No Grok Build (Cursor) subscription needed — Magpie models inside Grok Build, cross-platform, with a control console and multitask subagents."
originalDescription: "【Grok Build（Cursor）桥接增强版】无需 Grok Build 订阅也能用：Magpie Agent 把 Magpie 的模型与路由组接入 Grok Build（原 Cursor），跨 macOS / Windows / Linux，内置控制台与多任务子代理。No Grok Build (Cursor) subscription needed — Magpie models inside Grok Build, cross-platform, with a control console and multitask subagents."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/kingchen95272025/magpie-agent-cursor-bridge-enhanced"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [91]
topics: ["cursor", "cursor-plugin", "macos", "magpie", "magpie-plugin", "protocol-bridge", "magpie-agent"]
stars: 35
forks: 9
openIssues: 40
closedIssues: 5
watchers: 1
contributors: 5
recentReleases: 10
createdAt: "2026-11-12T09:34:54Z"
lastCommitAt: "2026-12-21T11:03:26Z"
lastReleaseAt: "2026-11-16T14:45:32Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 82
undervaluedScore: 38
maintainers: ["VincentLF0615", "blacker521", "XePope"]
openGraphImageUrl: "https://opengraph.githubassets.com/605adb3baab8de000613a2c488e7aee43719383cc6c167b510bb30dd34210386/kingchen95272025/magpie-agent-cursor-bridge-enhanced"
---

# Grok Build (Cursor) · Magpie Bridge (Enhanced Edition)

**Works without a Grok Build (Cursor) subscription**: this plugin connects the models and routing groups configured in **Magpie** to Grok Build's model menu. It hides the Grok Build Auto entry by default and keeps Grok Build's original login and Tab completion. You can also enable "Show Grok Build official models" so that official models and Magpie models are both selectable.

- **Current version**: `0.3.4` (local enhanced edition; engine `0.2.49`)
- **Compatibility range**: Grok Build (Cursor) 3.28.x to 3.35.4 (adapted for 3.34.23 / 3.35.4). The console reads the locally installed version; if it falls outside the range, it is marked "unverified" and running the self-check first is recommended.
- **Platform support**: macOS (Apple Silicon and Intel x64, LaunchAgent daemon; the Intel engine is downloaded for the platform from the matching Release asset).
