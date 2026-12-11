---
repo: "rbsahin/ClaudeFleetView"
name: "ClaudeFleetView"
description: "Single-pane control for every running Claude Code session: live session list, context and cost per session, attach/stop, all read from the files the CLI already writes. Windows, Tauri + Svelte."
readmeQualityOk: true
url: "https://github.com/rbsahin/ClaudeFleetView"
language: "Rust"
languages: ["Rust", "TypeScript", "Svelte"]
languagePcts: [40, 31, 29]
topics: ["claude", "claude-code", "developer-tools", "rust", "session-manager", "svelte", "tauri", "windows"]
stars: 8
forks: 1
openIssues: 0
closedIssues: 7
watchers: 1
contributors: 2
recentReleases: 2
createdAt: "2026-12-08T22:15:26Z"
lastCommitAt: "2026-12-11T19:58:30Z"
lastReleaseAt: "2026-12-11T06:36:29Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 33
maintainers: ["rbsahin"]
openGraphImageUrl: "https://opengraph.githubassets.com/b5a684d8dc17a2eb24dcf34a7afef6fd8d359669217079df75ca5ce622988aef/rbsahin/ClaudeFleetView"
---

# ClaudeFleetView

Single-pane control for every running Claude Code session.

Reads `~/.claude/sessions/<pid>.json`, the live session registry Claude Code
maintains, and lists every session whose process is still alive. No model is
called, so keeping the window open costs nothing.

> **Platform:** Windows only for now. Liveness checks read a Windows FILETIME,
> raising a session's window is a user32 call, and the whole thing has only been
> run against the Windows build of the CLI. The code is structured so a port is
> a matter of filling in the `#[cfg]` branches rather than rewriting anything —
> see [Porting](#porting).
>
> **Unofficial:** nothing FleetView reads is a documented API. It parses files
> Claude Code happens to write, so a CLI update can change what a column says.
> Every field is read permissively for exactly that reason.

## Install

**Windows 10 or 11, x64.** [**Download `ClaudeFleetView-Setup.exe`**][setup]
and run it — that link always points at the newest release, and downloads the
installer straight away.
