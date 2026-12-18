---
repo: "xuanji86/ainiee-translate-skill"
name: "ainiee-translate-skill"
description: "An independent, Agent-native novel translation system: it works similarly to AiNiee but does not depend on its application, with Claude Code acting as the translation engine."
originalDescription: "独立、Agent 原生的小说翻译系统：工作方式类似 AiNiee 但不依赖其应用运行，由 Claude Code 充当翻译引擎。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/xuanji86/ainiee-translate-skill"
language: "Python"
languages: ["Python"]
languagePcts: [97]
stars: 47
forks: 5
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-05-21T02:56:40Z"
lastCommitAt: "2026-12-18T09:54:41Z"
lastReleaseAt: "2026-09-29T05:13:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 32
maintainers: ["xuanji86", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/e3800c85d134cc1a60dae27fb211115fcec6df3463493ecb9cefccad93c507f6/xuanji86/ainiee-translate-skill"
---

# ainiee-translate

**An agent-native long-form translation pipeline**: let the coding agent itself serve as the translation engine and translate an entire book end to end.

[Installation](#安装) · [Quick start](#快速开始) · [How it works](#工作原理) · [Parallel translation](#并行翻译与项目状态) · [Commands](#命令) · [Modules](#模块) · [Quality loop](#质量闭环) · [Recommended workflow](#推荐流程与模型)

---

## What is this

It works similarly to [AiNiee](https://github.com/NEKOparapa/AiNiee), but **does not run the AiNiee application** (no GUI / HTTP / MCP). Translation is done **by the coding agent itself** (Claude Code / Codex), while a set of deterministic Python scripts handles parsing, scope definition, batch scheduling, glossary locking, the write-back gate, and export.

Supports **any source language → any target language**, not limited to Chinese translation.
