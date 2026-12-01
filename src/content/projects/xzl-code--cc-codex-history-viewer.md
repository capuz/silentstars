---
repo: "XZL-CODE/cc-codex-history-viewer"
name: "cc-codex-history-viewer"
description: "本地 Claude Code 历史 Prompt 与对话可视化工具 · Local desktop viewer for Claude Code prompt & conversation history"
readmeQualityOk: true
url: "https://github.com/XZL-CODE/cc-codex-history-viewer"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [60, 39]
stars: 10
forks: 2
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-05-16T12:11:25Z"
lastCommitAt: "2026-12-01T09:03:57Z"
lastReleaseAt: "2026-09-23T14:18:03Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 94
undervaluedScore: 63
maintainers: ["claude", "XZL-CODE"]
openGraphImageUrl: "https://opengraph.githubassets.com/87b3a64a03f55a7f9c6f559a5a0358afa0741b950f7ae3853bd8c3fd3ced4e81/XZL-CODE/cc-codex-history-viewer"
---

# Coding Agent History Viewer

**A local, read-only viewer for Claude Code, OpenAI Codex and Antigravity history**

English · [简体中文](https://github.com/XZL-CODE/cc-codex-history-viewer/blob/HEAD/README.zh-CN.md)

---

Coding Agent History Viewer is a Tauri desktop application that scans Claude Code, OpenAI Codex and Antigravity (Antigravity CLI plus the Gemini CLI it replaced) history locally and groups prompts, sessions, tool calls, and token usage by working directory. It only contacts GitHub to check for and download updates, and never uploads history.
