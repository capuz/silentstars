---
repo: "antorsae/dual-agent"
name: "dual-agent"
description: "Dual-agent development environment pairing Claude Code with Codex CLI in a collaborative tmux session"
readmeQualityOk: true
url: "https://github.com/antorsae/dual-agent"
language: "JavaScript"
languages: ["JavaScript", "TypeScript", "Shell"]
languagePcts: [52, 27, 21]
stars: 18
forks: 2
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2026-01-03T21:21:42Z"
lastCommitAt: "2026-11-30T14:16:10Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 61
undervaluedScore: 46
maintainers: ["antorsae", "auriml"]
openGraphImageUrl: "https://opengraph.githubassets.com/415316f798ed2d27ccc56f01bedd714c99736f7b44d067372f67f4a0094c0299/antorsae/dual-agent"
---

# Dual Agent Development Environment

Use **Claude Code**, **Codex**, or the **Antigravity TUI** to request independent reviews. Claude Code and Codex also support delegated implementation and custom tasks. Each job has its own prompt, project directory, saved result, and cancellation control.

## Installation

Install Node.js with npm and authenticate the CLIs you want to use as callers or workers. Run `./setup-dual-agent.sh` to open the home picker. Use **↑ / ↓** to move the highlight, **Space** to check or uncheck a home, and **Enter** to continue to its workers. Long lists scroll as you move. **Page Up / Page Down** moves a page, and **Home / End** jumps to either end. Press **q** or **Esc** to leave setup before installation.

Use **a** to check every home or **n** to clear the checks. Press **+** on a Claude or Codex row to enter a custom path for that caller. You can also enter `claude@/path` or `codex@/path` in the path prompt.
