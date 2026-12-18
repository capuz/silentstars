---
repo: "naidx0/nova"
name: "nova"
description: "Nova: a desktop app where AI Pilots (Claude Code, Codex or any ACP agent) work in your projects with you. macOS and Windows, MIT."
readmeQualityOk: true
url: "https://github.com/naidx0/nova"
homepage: "https://www.trysequence.app"
language: "Rust"
languages: ["Rust"]
languagePcts: [81]
topics: ["llm", "local-first", "mcp", "ai-agents", "claude-code", "codex", "desktop-app", "rust"]
stars: 8
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-09-10T15:44:10Z"
lastCommitAt: "2026-12-18T05:20:59Z"
lastReleaseAt: "2026-12-17T16:02:33Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 66
maintainers: ["naidx0"]
openGraphImageUrl: "https://opengraph.githubassets.com/88a7acdb6aeadd7f25c40823945cf7ebc5e2a80f50f4755519a032c93a7882ba/naidx0/nova"
---

A desktop app where AI Pilots (Claude Code, Codex and other coding agents) work in your projects, next to the people
  you work with, on your own plans and your own computers.

## Install

**macOS** (Apple silicon), in Terminal:

```sh
curl -fsSL https://github.com/naidx0/nova/releases/latest/download/install.sh | sh
```

**Windows** (x64), in PowerShell:

```powershell
irm https://github.com/naidx0/nova/releases/latest/download/install.ps1 | iex
```

**A server or another computer, no window** (Linux or macOS), for Nova Connect:

```sh
curl -fsSL https://github.com/naidx0/nova/releases/latest/download/install-node.sh | sh
```

The installers check the download's SHA-256 before anything is unpacked and stop on a mismatch or a missing checksum.
They need no admin rights, put `seqd` (Nova's command line) on your PATH and open Nova on its first-run screens.
`NOVA_VERSION=0.3.0` pins a release and `NOVA_INSTALL_DIR` picks the folder. Nova updates itself after that. To
download by hand, start over or uninstall, see [docs/INSTALL.md](https://github.com/naidx0/nova/blob/HEAD/docs/INSTALL.md).
