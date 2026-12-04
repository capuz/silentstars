---
repo: "Isllanrx/status_cli"
name: "status_cli"
description: "Status line in Rust for Claude Code, Codex  and Antigravity CLI"
readmeQualityOk: true
url: "https://github.com/Isllanrx/status_cli"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["statusline", "antigravity", "claudecode", "cli", "codex-cli", "developer-tools", "gemini", "rust", "terminal-ui"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-08T04:35:57Z"
lastCommitAt: "2026-12-04T20:23:51Z"
lastReleaseAt: "2026-10-30T16:27:41Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 82
undervaluedScore: 64
maintainers: ["Isllanrx"]
openGraphImageUrl: "https://opengraph.githubassets.com/b0a16491bbde0eb0d2424c68c65aa68a19bd08be482646fc26b4850d2511edde/Isllanrx/status_cli"
---

Status line for [Claude Code](https://code.claude.com/docs/en/statusline), the
[Antigravity CLI](https://www.antigravity.google/docs/cli/statusline) (`agy`) and the
[Codex CLI](https://github.com/openai/codex): usage limits, context and session time at the bottom of the terminal.
One Rust binary, no runtime. The line itself never waits on the network; new releases install in the background.

## Install

Linux and macOS:

```sh
curl -fsSL https://raw.githubusercontent.com/Isllanrx/status_cli/main/install.sh | sh
```

Windows (PowerShell 5.1 or 7):

```powershell
irm https://raw.githubusercontent.com/Isllanrx/status_cli/main/install.ps1 | iex
```

The installer checks the SHA-256, puts the binary in `~/.local/bin`, installs the
[CaskaydiaCove Nerd Font](https://github.com/ryanoasis/nerd-fonts) for the icons (Windows Terminal is switched to it
when it still uses the default Cascadia font; on Linux and macOS pick it in your terminal) and runs
`status_cli setup`, which configures every host it finds (with a `.bak-status_cli` backup). Open a new session
afterwards.
