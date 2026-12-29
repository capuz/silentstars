---
repo: "thomasog/multi-claude"
name: "multi-claude"
description: "Run multiple Claude Desktop accounts side by side: work + personal, each with its own sign-in, icon, taskbar button and Claude Code folder"
readmeQualityOk: true
url: "https://github.com/thomasog/multi-claude"
language: "PowerShell"
languages: ["PowerShell", "Shell"]
languagePcts: [42, 41]
topics: ["account-switcher", "anthropic", "claude", "claude-ai", "claude-desktop", "cli", "linux", "macos", "multi-account", "multiple-accounts"]
stars: 56
forks: 4
openIssues: 0
closedIssues: 3
watchers: 4
contributors: 6
recentReleases: 10
createdAt: "2026-10-13T22:46:43Z"
lastCommitAt: "2026-12-29T17:03:26Z"
lastReleaseAt: "2026-11-09T16:39:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 41
maintainers: ["thomasog", "Romequinco", "Yukk1No"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1418101016/87bc1858-b0e0-4e15-8dcf-fc80f1a564d6"
---

# multi-claude

**Run multiple Claude Desktop accounts at once.**<br>
Work and personal profiles, each with its own sign-in, its own colored icon and its own taskbar
button. Like browser profiles, for Claude.

Claude Desktop signs in to one account at a time. multi-claude adds **profiles**: each profile is the
official app opened with its own data folder, so it keeps its own login. Open them side by side, pin
them next to each other, tell them apart by color.

- **The official app, untouched.** Nothing is patched or copied, so Claude's updates keep working.
- **No artwork shipped.** Each icon is recolored from the Claude logo already on your computer.
- **Its own taskbar button on Windows**, instead of one more window stacked on the regular Claude.
- **Small and readable.** Plain scripts, no dependencies, no admin rights.

## Requirements

- **Windows 10 or 11** with Claude Desktop 3.1623 or later from [claude.ai/download](https://claude.ai/download),
  or the classic install in `%LOCALAPPDATA%\AnthropicClaude`.
- **macOS** with Claude in `/Applications` or `~/Applications`.
- **Linux** with the official Claude Desktop package for Ubuntu or Debian, and `python3`.
