---
repo: "liujiangnanchenjbguo/dsh-gufa-code"
name: "dsh-gufa-code"
description: "Craft Coding · AI-Assisted — VS Code-style IDE mode plugin for DeepSeek Harness (Monaco editor / Git / SSH / PTY terminal / official session docked on the right)"
originalDescription: "古法编程 · AI 辅助 — DeepSeek Harness 的 VS Code 风格 IDE 模式插件（Monaco 编辑器 / Git / SSH / PTY 终端 / 官方会话停靠右侧）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/liujiangnanchenjbguo/dsh-gufa-code"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [87]
topics: ["cursor", "deepseek-harness", "dsh-plugin", "ide", "monaco"]
stars: 51
forks: 9
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-05T02:43:51Z"
lastCommitAt: "2026-11-29T12:23:56Z"
lastReleaseAt: "2026-11-09T08:13:00Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 44
maintainers: ["liujiangnan"]
openGraphImageUrl: "https://opengraph.githubassets.com/711555f8a34caa43a93edc6051e10e72e9884aeef4c3af761ad0dafe710039d7/liujiangnanchenjbguo/dsh-gufa-code"
---

# Craft Coding · AI-Assisted (dsh-gufa-code)

> **Craft coding: use AI fully, sensibly, and with restraint.**
> In DeepSeek Harness, one click takes you into a VS Code-style IDE: the editor, file tree, and terminal are on the left, and the current DSH session is on the right. What it changed, what it ran, and when it is waiting for your confirmation are all in view.

## What this is

A DSH plugin. After you click **Craft Coding** in the "…" menu of a workspace row, the main panel switches to a three-column IDE:

- **Left**: activity bar + Explorer / Global Search / Source Control / SSH / Terminal;
- **Middle**: Monaco editor (tabs, breadcrumbs, status bar, side-by-side file comparison, Git diff, ⌘+click/F12 to jump to definition; built-in system APIs such as `parseInt` open a read-only tab of the TypeScript lib; clicking a file reference chip in a session jumps directly to the matching line in the Craft editor);
- **Right**: **the official DSH session panel docked as-is**. Tool calls, automatic file reads and writes, approval dialogs, slash commands, context references, and session history all remain.
