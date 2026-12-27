---
repo: "The-garden-of-sinner/token-trace"
name: "token-trace"
description: "A local, cross-session, cross-platform AI agent context transfer tool and detail index. Supports WorkBuddy, Codex, ZCode, DeepSeek Harness, and Antigravity. No third-party dependencies, no disk writes, zero JavaScript."
originalDescription: "跨会话、跨平台的本地 AI Agent 上下文传递器及详情索引。支持 WorkBuddy、Codex、ZCode、DeepSeek Harness、Antigravity，无需三方依赖，不写盘，零 JavaScript。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/The-garden-of-sinner/token-trace"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["antigravity", "codex", "dsh", "python"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-05T10:01:47Z"
lastCommitAt: "2026-12-27T16:39:59Z"
lastReleaseAt: "2026-11-08T05:59:14Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 55
maintainers: ["The-garden-of-sinner", "mxxnpu"]
openGraphImageUrl: "https://opengraph.githubassets.com/7ff5805dcb2e55b6b3453a8e7df62664b44116b463673dab48ddb85edcd698bc/The-garden-of-sinner/token-trace"
---

# Token Trace

[English](https://github.com/The-garden-of-sinner/token-trace/blob/HEAD/README.en.md) · [Download v2.3.1](https://github.com/The-garden-of-sinner/token-trace/releases/tag/v2.3.1) · [Quick Start](#快速开始) · [Cross-Agent Handoff](#跨-agent-接续) · [Example Prompts](#示例提示词) · [Docs](https://github.com/The-garden-of-sinner/token-trace/blob/HEAD/docs/README.md)

**Token Trace (`tt`) is a local, cross-session, cross-platform context transfer tool and detail index for AI agents.** Search conversations, tool calls, and raw output by project, resume development tasks, and analyze token usage.

Supports WorkBuddy, Codex, ZCode, DeepSeek Harness, and Antigravity. Reads local records only and uses an in-memory index by default. Zero third-party Python dependencies, zero JavaScript.

## Quick Start

Requires Python 3.8+. Some compressed records require [zstd](https://github.com/The-garden-of-sinner/token-trace/blob/HEAD/docs/reference/data.md#各平台的统计口径).
