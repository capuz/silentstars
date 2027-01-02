---
repo: "tinqiao-oss/engramory"
name: "engramory"
description: "A general-purpose long-term memory layer for agents: agents record important information by type as multiple readable markdown memory documents, listed as links in a length-limited index that is automatically injected into each session. DeepSeek Harness (dsh) has a dedicated plugin, dsh-engramory."
originalDescription: "Agent 通用长期记忆层：Agent 将重要信息按类型记录为多篇可读的 markdown 记忆文档，文档以链接形式列在限长索引中，索引随会话自动注入。DeepSeek Harness（dsh）有专用插件 dsh-engramory。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/tinqiao-oss/engramory"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [60, 40]
topics: ["agent-memory", "ai-agents", "claude-code", "llm-memory", "markdown", "memory", "codex", "knowledge-base", "long-term-memory", "prompt-engineering"]
stars: 230
forks: 12
openIssues: 2
closedIssues: 12
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-06-13T14:15:28Z"
lastCommitAt: "2027-01-02T10:42:56Z"
lastReleaseAt: "2026-12-27T07:40:45Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 96
undervaluedScore: 32
maintainers: ["tinqiao-oss", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1268424426/76c9bbec-8aa3-44e7-a6b6-16e32df3efe4"
---

**Simplified Chinese** | [English](https://github.com/tinqiao-oss/engramory/blob/HEAD/README.en.md)

# Engramory

**A general-purpose long-term memory layer for agents.** What an AI remembers is stored as individual plain markdown files. A pointer-only index, `MEMORY.md`, lists all the notes. It is read at the start of each session, and details are opened when needed. No database, vector store, or server is required. The files are readable and editable directly. Claude Code, Codex, [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (dsh), OpenClaw, and others can use it. One tool handles writes, and other tools can read the same store as read-only.

**dsh has a dedicated plugin**, `dsh-engramory`. Install it and it works right away: it automatically includes the index, and most writes that would push the index past its limit are blocked before they reach disk. The sidebar also gains a Memory page. Claude Code uses a hook to block over-limit writes; other tools rely on rules plus a validation script.
