---
repo: "nexus-xyz/nexus"
name: "nexus"
description: "The Nexus coding agent, in Rust"
readmeQualityOk: true
url: "https://github.com/nexus-xyz/nexus"
homepage: "https://nexus.inc"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [75, 23]
topics: ["ai-agents", "cli", "coding-agents", "desktop-app", "gpui", "mcp", "rust"]
stars: 23
forks: 12
openIssues: 77
closedIssues: 91
watchers: 1
contributors: 16
recentReleases: 10
createdAt: "2026-11-18T14:15:53Z"
lastCommitAt: "2026-12-29T11:06:09Z"
lastReleaseAt: "2026-12-01T21:01:42Z"
status: "newborn"
tags: ["hidden_gem", "release_machine", "fork_magnet"]
healthScore: 90
undervaluedScore: 53
maintainers: ["goerll", "bitfalt", "raxorpro99"]
openGraphImageUrl: "https://opengraph.githubassets.com/0e8ddd4230880aa8ffc7852cea66360617298a02ac7502526cdeda163e1784c3/nexus-xyz/nexus"
discussionCount: 1
---

Nexus is one place for all your coding agents. Run Claude Code, Codex, Grok, OpenCode, Antigravity, Muse Code and Mistral Vibe side by side.
Run agents unmodified on your computer. Claude Code, Codex, OpenCode and Nexus's own agent also run on cloud machines.
Mistral Vibe runs on your computer only.
Every session gets a workbench with a browser, a terminal, files and changes.
You can follow and answer synced sessions from your phone.

This repository holds the native desktop app for macOS, Linux and Windows, the `nexus` command line, and the phone app.
The desktop app draws its interface on the GPU with [GPUI](https://www.gpui.rs), the UI framework behind the Zed editor.

## Install

You need a Nexus account to use the app. If you have none, the first sign-in in your browser creates it.

**Desktop app.** Download a package for your platform from the [download page](https://nexus.inc/download),
or install it with one command.

On macOS or Linux:

```sh
curl -fsSL https://raw.githubusercontent.com/nexus-xyz/nexus/main/apps/desktop/packaging/install/install.sh | sh
```

On Windows, in PowerShell:
