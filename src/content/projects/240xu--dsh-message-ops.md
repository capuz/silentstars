---
repo: "240xu/dsh-message-ops"
name: "dsh-message-ops"
description: "DSH web plugin: message rollback + delete + branch in one. Message rollback, delete, and branch combined (surface replace semantics, disk-level branch fork, zero npm dependencies, Windows/Termux dual platform)"
originalDescription: "DSH web plugin: message rollback + delete + branch in one. 消息回滚/删除/分支三合一（surface replace 语义，磁盘级分支 fork，零 npm 依赖，Windows/Termux 双端）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/240xu/dsh-message-ops"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["dsh-plugin"]
stars: 12
forks: 10
openIssues: 3
closedIssues: 7
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-09-27T01:27:22Z"
lastCommitAt: "2026-12-29T18:01:15Z"
lastReleaseAt: "2026-11-30T08:59:33Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 83
undervaluedScore: 64
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/ba173e617c21d0eef37353da92c6b7fa2f815b37ebb5cf0a63d381eb426ae73d/240xu/dsh-message-ops"
---

# @240xu/dsh-message-ops

DSH web plugin: **message rollback + delete + restore**. It only adds capabilities that the official dsh does **not** have:
roll back to any message, delete a single message, restore, fork from a user message (opencode before semantics), edit and resend (independent edit branch), and move an entire session to the recycle bin.
(Markdown export is not reimplemented; use the official `/api/session.export`.)

## Quick install (10 seconds)

**One command installs it. A fresh install of DSH 0.3.0-rc.1 was verified with hot loading; upgrading from ≤0.76 requires one restart (see below).** Copy this line into the terminal (fill in `--profile` as appropriate: `web` for the web client, `desktop` for the desktop app):

```sh
dsh plugin --profile web add @240xu/dsh-message-ops@0.80.29
```

After installing, refresh the page. If the settings page or `/api/message-ops/session/trash` still does not appear, restart the DSH process
(Ctrl+C to stop the current `dsh web` or the desktop app, then start it as usual).

Post-install self-check (optional, 30 seconds; all three should show the expected values, run under `~/.dsh/profiles/web`):
