---
repo: "GammaExpansion/delegate-plugin"
name: "delegate-plugin"
description: "Run your coding agents as native Claude Code subagents. Put Codex, Antigravity (Gemini), Grok and DeepSeek Harness to work on the accounts you already have, without leaving Claude Code: background tasks, worktrees, mid-task steering, your own permission mode."
readmeQualityOk: true
url: "https://github.com/GammaExpansion/delegate-plugin"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [74, 26]
topics: ["claude-code", "claude-code-plugin", "code-review", "codex", "coding-agents", "gemini", "google-antigravity", "multi-agent", "openai-codex", "subagents"]
stars: 12
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-11-20T05:57:52Z"
lastCommitAt: "2026-12-28T16:13:58Z"
lastReleaseAt: "2026-12-28T16:15:01Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 40
maintainers: ["GammaExpansion"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1465042749/48f36008-80e3-4538-b1dc-4acc6d9c59c8"
---

The other agent does the reading, testing, and debugging through its own account. Claude writes the brief and reads the report, and no Claude model sits in between while it works.

Every delegate is a native subagent: watch it work, [change its mind halfway](#change-its-mind-while-it-works), run several in parallel, give each its own worktree, or [pick the conversation up tomorrow](#pick-the-conversation-up-tomorrow). No new API keys: each agent uses the CLI login or provider you already set up.

```text
/plugin marketplace add GammaExpansion/delegate-plugin
/plugin install delegate@delegate-marketplace
```

**Available now** · OpenAI Codex (GPT) · Google Antigravity (Gemini) · Grok Build (Grok) · DeepSeek Harness (DeepSeek)<br>
**On the roadmap** · OpenCode · [add your own](https://github.com/GammaExpansion/delegate-plugin/blob/HEAD/CONTRIBUTING.md#adding-a-backend)

*Works with Claude Code 2.1.354 or later and any one of the four agents. [What you need](#install).*

## Recipes

Ask in plain language, and Claude picks the subagent.
