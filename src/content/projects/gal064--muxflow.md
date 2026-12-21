---
repo: "gal064/muxflow"
name: "muxflow"
description: "Remote-first tmux IDE for coding agents. Agent notifications on desk and phone, voice replies, screenshot paste over SSH, multi-host, ports, files, and Git."
readmeQualityOk: true
url: "https://github.com/gal064/muxflow"
homepage: "https://gal064.github.io/muxflow/"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [70, 21]
topics: ["ai-agents", "android", "claude-code", "codex", "coding-agents", "developer-tools", "linux", "macos", "rust", "ssh"]
stars: 132
forks: 10
openIssues: 1
closedIssues: 3
watchers: 1
contributors: 4
recentReleases: 10
createdAt: "2026-09-17T01:01:08Z"
lastCommitAt: "2026-12-21T19:47:29Z"
lastReleaseAt: "2026-10-09T05:57:43Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 94
undervaluedScore: 36
maintainers: ["gal064", "Teejer", "lshegll"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1373781936/f997adf2-b2c9-44e7-b8f5-3be7476119b3"
discussionCount: 1
---

# Muxflow

**Remote-first tmux IDE for coding agents.**

Agent notifications on desk and phone, voice replies, screenshot paste over
SSH, multi-host, ports, files, and Git.

## Features

### tmux based

Sessions stay on the host. Close the app, reboot your laptop, or switch machines and every window, pane, and process is still there when you come back. Sessions are workspaces, windows are tabs, and renames flow both ways.

### Works across SSH

Attach to a [remote host](https://github.com/gal064/muxflow/blob/HEAD/docs/remote-host.md), Linux or macOS, through your existing OpenSSH config. The helper talks over SSH and a private Unix socket, never a TCP port, and several hosts can be shown [side by side](https://github.com/gal064/muxflow/blob/HEAD/docs/multi-host.md). The Remote tab forwards ports and opens the desktop on supported Wayland hosts.

### Native paste across SSH

Copy a screenshot or a file on your laptop and paste it into a pane on a remote host. Muxflow uploads it over the same SSH connection and drops the path into the terminal, so Codex or Claude Code sees the image as if it were local.
