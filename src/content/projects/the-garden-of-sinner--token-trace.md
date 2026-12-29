---
repo: "The-garden-of-sinner/token-trace"
name: "token-trace"
description: "A cross-session, cross-platform local AI Agent context handoff tool and detail indexer. Supports WorkBuddy, Codex, ZCode, DeepSeek Harness, and Antigravity. No third-party dependencies, writes nothing to disk, zero JavaScript."
originalDescription: "跨会话、跨平台的本地 AI Agent 上下文传递器及详情索引。支持 WorkBuddy、Codex、ZCode、DeepSeek Harness、Antigravity，无需三方依赖，不写盘，零 JavaScript。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/The-garden-of-sinner/token-trace"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["antigravity", "codex", "dsh", "python"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-05T10:01:47Z"
lastCommitAt: "2026-12-29T17:02:24Z"
lastReleaseAt: "2026-11-08T05:59:14Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 55
maintainers: ["The-garden-of-sinner"]
openGraphImageUrl: "https://opengraph.githubassets.com/7ff5805dcb2e55b6b3453a8e7df62664b44116b463673dab48ddb85edcd698bc/The-garden-of-sinner/token-trace"
---

# Token Trace

[English](https://github.com/The-garden-of-sinner/token-trace/blob/HEAD/README.en.md) · [Download latest release](https://github.com/The-garden-of-sinner/token-trace/releases/latest) · [Quick start](#快速开始) · [Cross-agent handoff](#跨-agent-接续) · [Review tool calls and original text](#回查工具调用与原文) · [Prompts](#典型场景与提示词) · [Usage](#上下文与用量) · [Docs](https://github.com/The-garden-of-sinner/token-trace/blob/HEAD/docs/README.md)

**Token Trace (`tt`) is a cross-session, cross-platform local AI Agent session index and context handoff tool.** Search conversations, tool calls, and raw output by project, resume development tasks, and analyze token overhead.

Supports WorkBuddy, Codex, ZCode, DeepSeek Harness, and Antigravity. Reads local records only, and uses an in-memory index by default. Zero third-party Python dependencies, zero JavaScript.

## Quick start

Requires Python 3.8+. Some compressed records require [zstd](https://github.com/The-garden-of-sinner/token-trace/blob/HEAD/docs/reference/data.md#各平台的统计口径).
