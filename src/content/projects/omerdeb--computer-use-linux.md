---
repo: "omerdeb/computer-use-linux"
name: "computer-use-linux"
description: "Open-source Computer Use MCP server & CLI for AI agents (Claude Code, Cursor, Codex). Fast AT-SPI/UIA/AX desktop control, 0.1s screenshots & live terminals — local alternative to Anthropic Computer Use & PyAutoGUI."
readmeQualityOk: true
url: "https://github.com/omerdeb/computer-use-linux"
homepage: "https://computeruselinux.vercel.app"
language: "Python"
languages: ["Python"]
languagePcts: [80]
topics: ["ai-agents", "computer-use", "desktop-automation", "gui-automation", "linux", "macos", "windows", "kde", "mcp", "wayland"]
stars: 23
forks: 18
openIssues: 79
closedIssues: 57
watchers: 1
contributors: 14
recentReleases: 3
createdAt: "2026-10-29T19:19:40Z"
lastCommitAt: "2026-12-28T13:33:39Z"
lastReleaseAt: "2026-12-20T22:54:09Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 86
undervaluedScore: 55
maintainers: ["omerdeb", "sumitkhond111-del", "cllxswq"]
openGraphImageUrl: "https://opengraph.githubassets.com/ce2d6c2971ad1d7e8bc88fe7205be389b6e649c2958cd1e8840946912346d050/omerdeb/computer-use-linux"
discussionCount: 1
---

Sponsored by<br>

## Choose your path

- **Install:** [Set up `computer-use-linux` on Linux, Windows, or macOS](#install).
- **Desktop control:** [Inspect accessibility trees, batch UI steps, and grab 0.1 s frames](#desktop-control).
- **Open terminals:** [Read and send input to live Konsole, tmux, kitty, or SSH sessions](#open-terminals).
- **Parallel agents & connectors:** [Run concurrent agents with `--agent`](#parallel-agents) or [connect via CLI, MCP, or HTTP](#connect-your-agent).

Keep using your shell for everything a shell can do. Use `cul` where a shell stops: signed-in browsers, visual checks on apps you are building, GUI apps without APIs, and live terminal sessions already open on your desktop.

---

## Install

**Linux**

```bash
git clone https://github.com/omerdeb/computer-use-linux
cd computer-use-linux
./install.sh                    # installs wrappers under ~/bin (plus cul alias) and checks packages
computer-use-linux setup        # enables accessibility; check "Allow restoring…" → Share in the Wayland prompt
computer-use-linux caps         # verifies active backends and permissions
```
