---
repo: "zijiu123/dsh-plugin-knowledge-tutor"
name: "dsh-plugin-knowledge-tutor"
description: "Learning mode: assesses what you already know first, then teaches, logs the concepts you don't understand as a checklist, and picks up where it left off in the next session. DeepSeek Harness plugin."
originalDescription: "学习模式：先摸底再讲、把不懂的挂成清单，下次会话接着讲。DeepSeek Harness 插件。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/zijiu123/dsh-plugin-knowledge-tutor"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [88]
topics: ["agent-preset", "deepseek-harness", "dsh-plugin", "learning", "tutor"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-03T05:22:49Z"
lastCommitAt: "2026-12-28T14:37:28Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 78
undervaluedScore: 46
maintainers: ["zijiu123"]
openGraphImageUrl: "https://opengraph.githubassets.com/933b53d15cdda11ba0d43b198b09fc33e9dd42bdb0a6b2dea087480dce852750/zijiu123/dsh-plugin-knowledge-tutor"
---

# Knowledge Equalizer Tutor · Learning Mode

Ask about a word you have no idea about. It first works out what you already know, then explains in plain language layer by layer, draws a diagram if an explanation doesn't land, and finally gives you a small task that takes five minutes. **Anything you don't understand is recorded and still there next session.**

This is an agent preset (mode) plus a panel for DeepSeek Harness. Once installed, a 'Learning Mode' option appears in the selector when you start a new session. Choosing it activates this persona and its tools.

## What problem it solves

You search online for 'what is a closure' and get an explanation. What you actually don't understand is 'scope', which appears early in that explanation. But nobody tells you what to learn first, so you keep asking until the twentieth round before you finally get it.

This mode does three things:
