---
repo: "XiaoZhi0079/codex-claude-session-manager"
name: "codex-claude-session-manager"
description: "Codex & Claude Code Session Manager"
originalDescription: "Codex & Claude Code Session Manager"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/XiaoZhi0079/codex-claude-session-manager"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [90]
stars: 11
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-07T08:11:22Z"
lastCommitAt: "2026-12-14T10:04:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 65
undervaluedScore: 9
maintainers: ["XiaoZhi0079"]
openGraphImageUrl: "https://opengraph.githubassets.com/73bffd89e1547c7be1706276f2d29ddfd0b2201469bd680724e3ab24d9dae8e4/XiaoZhi0079/codex-claude-session-manager"
---

# Codex & Claude Code Session Manager

A session management tool for Codex and Claude Code on Windows. It lets you view, diagnose, edit, delete, and restore local sessions in your browser.

## Main Features

- Browse Codex and Claude Code history by platform, project, and session.
- Compact mode shows user messages, model replies, tool calls, and tool results in the order visible to the client. Full mode shows the actual records written to disk for inspection.
- Edit messages, tool arguments, and embedded tool results in the current turn. Atomically delete a complete tool interaction by call ID.
- Delete a single turn, or truncate the session starting from a specified turn.
- Identify and diagnose subagents: Claude Code can view the context of linked subagents. Codex subagents are collapsed under their parent session and display their nickname and task name.
- Delete complete sessions individually or in batches.
- After renaming a folder, migrate Codex and Claude Code history sessions to the new project path.
- Export selected Codex sessions as a single `.ccsm` migration package, then import it on another computer after verifying the project contents.
