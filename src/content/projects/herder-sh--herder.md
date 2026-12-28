---
repo: "herder-sh/herder"
name: "herder"
description: "Run Claude Code, Codex, Cursor and OpenCode across all your accounts and machines. Rust daemon, TUI, Mac and iOS apps."
readmeQualityOk: true
url: "https://github.com/herder-sh/herder"
homepage: "https://herder.sh"
language: "Rust"
languages: ["Rust", "Swift"]
languagePcts: [72, 23]
topics: ["ai-agents", "claude-code", "codex", "coding-agents", "cursor", "developer-tools", "ios", "macos", "opencode", "rust"]
stars: 47
forks: 9
openIssues: 45
closedIssues: 278
watchers: 1
contributors: 9
recentReleases: 10
createdAt: "2026-10-02T10:48:28Z"
lastCommitAt: "2026-12-28T13:38:19Z"
lastReleaseAt: "2026-10-20T11:02:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 46
maintainers: ["minvs1", "chamione"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1401524791/af3e7592-495f-45c7-a941-3ec55b553145"
discussionCount: 1
---

# herder

**Keep every coding agent working, on every machine you own.**

Run Claude Code, Codex, Cursor and OpenCode across all your accounts and machines.<br>
Watch and steer them from a terminal, your Mac, your iPhone, Slack or Telegram.

[Website](https://herder.sh) ·
[Install](#install) ·
[Releases](https://github.com/herder-sh/herder/releases) ·
[iPhone app](https://apps.apple.com/app/id6819734090) ·
[Scripting](https://github.com/herder-sh/herder/blob/HEAD/crates/herder/README.md) ·
[Hub](https://github.com/herder-sh/herder/blob/HEAD/deploy/README.md)

herder runs coding agents (Claude Code, Codex, Cursor and OpenCode) across all your
accounts and Linux machines. It drives each vendor's own unmodified CLI and never touches
provider login tokens. A daemon on each machine hosts agent sessions, fails over between
accounts when one hits its limit, and an optional hub keeps sessions durable. You watch
and steer them from a terminal UI or the native apps for macOS, iOS and Linux, built on a shared
Rust client core.

**Status:** early. Releases ship, but expect rough edges and breaking changes before 1.0.
