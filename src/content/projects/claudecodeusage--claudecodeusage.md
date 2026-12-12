---
repo: "ClaudeCodeUsage/ClaudeCodeUsage"
name: "ClaudeCodeUsage"
description: "VS Code extension for local Claude Code and OpenAI Codex token usage, cache, quotas, and API-equivalent cost insights."
readmeQualityOk: true
url: "https://github.com/ClaudeCodeUsage/ClaudeCodeUsage"
homepage: "https://marketplace.visualstudio.com/items?itemName=growthjack.claude-code-usage"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [89]
topics: ["claude-code", "extension-vscode", "vscode", "codex", "openai-codex", "quota-tracker", "token-usage", "vscode-extension"]
stars: 79
forks: 36
openIssues: 2
closedIssues: 40
watchers: 0
contributors: 23
recentReleases: 0
createdAt: "2025-07-19T11:42:25Z"
lastCommitAt: "2026-12-12T18:46:54Z"
lastReleaseAt: "2026-08-28T08:55:23Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 95
undervaluedScore: 55
maintainers: ["Carl723000", "rsyuzyov", "zeyutang"]
openGraphImageUrl: "https://opengraph.githubassets.com/a5e251fcdf039bab8a4fe9bfd008b38aa31010195f3a24fabc8582d6b7c99e90/ClaudeCodeUsage/ClaudeCodeUsage"
---

# Claude Code Usage

**Track Claude Code and OpenAI Codex usage locally in VS Code.** See today's
tokens in the status bar, remaining quota, cache usage, project and session
trends, and optional usage advice in one dashboard. Install from the
[VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=growthjack.claude-code-usage)
or [Open VSX](https://open-vsx.org/extension/GrowthJack/claude-code-usage).

The extension reads local provider logs. **Processed** Codex tokens include
input and output; **uncached usage** excludes cached input, and quota is the
**last local observation**, not a live account balance. Claude costs and Codex
API-equivalent prices are estimates, **not bills or subscription charges**.
Provider accounts remain the source of truth for billing. The
[简体中文说明](https://github.com/ClaudeCodeUsage/ClaudeCodeUsage/blob/HEAD/README-zh-CN.md) covers the same features in detail.

Open the dashboard by clicking either usage indicator in the VS Code status
bar. See [features](#features-at-a-glance), [privacy](#privacy),
[installation](#install), and [contributors](#credits) below.
