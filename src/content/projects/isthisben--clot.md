---
repo: "isthisben/clot"
name: "clot"
description: "350 KB native macOS screen recorder + MCP server in Blood & Objective-C"
readmeQualityOk: true
url: "https://github.com/isthisben/clot"
language: "Objective-C"
languages: ["Objective-C", "Python", "C"]
languagePcts: [30, 26, 21]
topics: ["blood", "bloodlang", "claude-code", "codex", "macos", "mcp", "screen-recorder"]
stars: 165
forks: 13
openIssues: 9
closedIssues: 3
watchers: 1
contributors: 7
recentReleases: 3
createdAt: "2026-12-25T13:46:32Z"
lastCommitAt: "2026-12-31T11:26:04Z"
lastReleaseAt: "2026-12-26T09:48:48Z"
status: "newborn"
tags: []
healthScore: 82
undervaluedScore: 24
maintainers: ["isthisben", "WarEnek", "glasses666"]
openGraphImageUrl: "https://opengraph.githubassets.com/60fa8df8394138073bd891adf66bc71d839a510cda6ae77434e3f88018def569/isthisben/clot"
---

A native screen studio for humans and coding agents.</p>

> **On Linux?** Build the Wayland backend from source. [Start here](#linux-wayland).

## Quickstart

On Windows x64, [build and run clot from source](https://github.com/isthisben/clot/blob/HEAD/windows/README.md).

[clot v0.3.0](https://github.com/isthisben/clot/releases/tag/v0.3.0) adds
[fixed blur regions](#blur-part-of-a-window) that follow click zooms.
[Audio](#record-sound) stays off by default.

On an Apple Silicon Mac running macOS 15 or later, choose one install method.

**Homebrew**

```sh
brew install isthisben/tap/clot
```

Homebrew installs the version pinned in the [tap](https://github.com/isthisben/homebrew-tap).
Use `brew upgrade clot` to update or `brew uninstall clot` to remove it.

**Shell installer**

```sh
curl -fsSL https://raw.githubusercontent.com/isthisben/clot/main/install.sh | sh && export PATH="$HOME/.local/bin:$PATH"
```

The script downloads the latest release, checks the archive checksum and
the executable’s signature, then installs `clot` in `~/.local/bin`. Keep that
directory on your `PATH` for future sessions.
