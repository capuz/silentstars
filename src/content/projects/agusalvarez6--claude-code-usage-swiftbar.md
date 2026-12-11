---
repo: "agusalvarez6/claude-code-usage-swiftbar"
name: "claude-code-usage-swiftbar"
description: "Claude Code usage for SwiftBar."
readmeQualityOk: true
url: "https://github.com/agusalvarez6/claude-code-usage-swiftbar"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["anthropic", "claude", "claude-code", "developer-tools", "macos", "menubar", "plugin", "swiftbar"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-08-18T23:37:27Z"
lastCommitAt: "2026-12-11T19:55:52Z"
lastReleaseAt: "2026-08-18T23:38:00Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 65
undervaluedScore: 8
maintainers: ["agusalvarez6"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1338922814/28e3519b-0a5e-45b3-9307-3f379c8864f3"
---

# Claude Code Usage for SwiftBar

This [SwiftBar](https://github.com/swiftbar/SwiftBar) plugin shows Claude Code's
rolling **5-hour** and **7-day** usage in the macOS menu bar. It uses the same data
as Claude Code's `/usage` command.

The crab reacts as either window approaches its limit. The 5-hour row estimates when
the current average pace will reach the limit.

## Security and data

The plugin reads Claude Code's OAuth access token from your macOS Keychain. It keeps
the token in memory and sends it only to `api.anthropic.com` over HTTPS. It doesn't
write the token to disk or refresh it.

The cache in `$TMPDIR` stores the last usage result and fetch time. It contains no
credentials.

The plugin uses only Node.js built-ins. It requires no API key or background service.

## Requirements

- macOS with [SwiftBar](https://github.com/swiftbar/SwiftBar)
- Node.js 18 or later on your `PATH`
- An active Claude Code login

## Install

1. Install SwiftBar:

   ```bash
   brew install --cask swiftbar
   ```

2. Open SwiftBar and select a plugin folder.

3. Clone this repository and run the installer:
