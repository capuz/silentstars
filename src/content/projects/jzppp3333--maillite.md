---
repo: "jzPPP3333/MailLite"
name: "MailLite"
description: "Local multi-mailbox real-time conversation send/receive and verification code extraction terminal · No AI reading of mail · No telemetry · Go single-file backend (no CGO) and three-platform desktop client"
originalDescription: "本地多邮箱实时对话收发与验证码提取终端 · 不调用 AI 读信 · 无遥测 · Go 单文件后端（无 CGO）与三端桌面客户端"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/jzPPP3333/MailLite"
homepage: "https://linux.do/"
language: "TypeScript"
languages: ["TypeScript", "Go"]
languagePcts: [54, 42]
topics: ["email-client", "golang", "imap", "otp", "privacy", "pwa", "self-hosted", "sqlite"]
stars: 44
forks: 6
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-06T08:08:06Z"
lastCommitAt: "2026-12-25T10:53:43Z"
lastReleaseAt: "2026-12-08T12:23:35Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 48
maintainers: ["jzPPP3333"]
openGraphImageUrl: "https://opengraph.githubassets.com/ea667e4bdbe10566beb19cbb59e90ccdd1e14f5fb7398225b12d34399fad9dfe/jzPPP3333/MailLite"
---

MailLite is a locally running tool for managing multiple mailboxes and aggregating verification codes. The compiled server is a pure Go single file of about 16–17 MB (with an embedded pre-compressed React frontend and SQLite FTS5 index). It supports incremental sync via `IMAP` and `Microsoft Graph`, and additionally provides a Wails v3 three-platform desktop client and a Docker image. All credentials and emails are encrypted and stored locally.

---

## Features

- **Dual views and send control**: The `/` three-column view and the `/tg` conversation view can be switched at any time. Both view top bars always show a one-click mark-all-read for the current scope. Supports inbox/sent/spam folders, multiple sender aliases with independent external SMTP, 5-second send recall, scheduled sending, and 5-second delete undo.
- **Multi-protocol and bulk account governance**: Supports `IMAP`, `Microsoft Graph`, and native Google / Microsoft OAuth2 with automatic renewal. Provides multi-field paste with column splitting, staggered bulk validity checks, zero-disk-write incognito quick lookup, and inline filtering for hundreds of accounts.
