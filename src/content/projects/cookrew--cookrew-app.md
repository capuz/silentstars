---
repo: "cookrew/cookrew-app"
name: "cookrew-app"
description: "Open-source workspace where AI agents talk, drive browsers, and recruit help — terminals, notes, and live browsers wired together on one canvas. Cables are the permissions; every agent speaks one CLI."
readmeQualityOk: true
url: "https://github.com/cookrew/cookrew-app"
homepage: "https://cookrew.dev"
language: "TypeScript"
languages: ["TypeScript", "Go"]
languagePcts: [70, 20]
topics: ["agent-teams", "ai-agents", "claude-code", "codex", "developer-tools", "electron", "infinite-canvas", "multi-agent"]
stars: 7
forks: 0
openIssues: 24
closedIssues: 86
watchers: 0
contributors: 3
recentReleases: 5
createdAt: "2026-07-22T15:13:47Z"
lastCommitAt: "2026-12-25T10:48:06Z"
lastReleaseAt: "2026-11-06T03:54:37Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 61
maintainers: ["favon24", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1308961728/6d5de6d1-8b67-4b14-9a0c-4e55428b17d5"
---

# Cookrew

A desktop app for running a crew of AI coding agents on your own machine. One view
zooms from your devices down to a single agent's terminal, your phone reaches the
same crew, and every agent gets a `cookrew` CLI to talk to the others.

[cookrew.dev](https://cookrew.dev)

## Download

On a Mac (Apple Silicon or Intel, macOS 13.5 or later), one line in Terminal:

```bash
curl -fsSL https://cookrew.dev/install.sh | sh
```

or with Homebrew:

```bash
brew install --cask cookrew/tap/cookrew
```

Both check the download against the release's checksum and open without the
"Apple could not verify" stop. Cookrew keeps itself up to date after that.

Or download from the **[latest release](https://github.com/cookrew/cookrew-app/releases/latest)**:

| Platform | File |
| --- | --- |
| macOS, Apple Silicon | `Cookrew-<version>-arm64.dmg` |
| macOS, Intel | `Cookrew-<version>.dmg` |
| Windows (preview) | `Cookrew-<version>-windows-preview-x64.exe` |

Windows is a preview: agents end when the app closes, and the `cookrew` CLI is not
supported there.
