---
repo: "hivemux/hivemux"
name: "hivemux"
description: "See and switch between every Claude Code session from one tmux sidebar"
readmeQualityOk: true
url: "https://github.com/hivemux/hivemux"
homepage: "https://hivemux.dev"
language: "Python"
languages: ["Python"]
languagePcts: [59]
topics: ["ai-agents", "claude-code", "developer-tools", "ghostty", "macos", "terminal", "tmux", "tmux-plugin", "agentic-coding", "ai-coding"]
stars: 6
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-07T00:52:14Z"
lastCommitAt: "2026-12-15T09:56:46Z"
lastReleaseAt: "2026-10-12T09:08:03Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 53
maintainers: ["esteban-eg-kim", "hivemux-autopilot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1408071380/6cdd0d2a-01ab-421f-987d-b9ad93c2e6cf"
discussionCount: 0
---

# <img src="https://raw.githubusercontent.com/hivemux/hivemux/HEAD/docs/logo/hivemux-logo.svg" alt="" width="40"> hivemux

**English** · [한국어](https://github.com/hivemux/hivemux/blob/HEAD/README.ko.md) · [hivemux.dev](https://hivemux.dev) · [Docs](https://hivemux.dev/docs/) · [Guides](https://hivemux.dev/guides/)

**Run five Claude Code sessions at once and always know which one needs you.**

hivemux adds a sidebar to every tmux window that lists every Claude Code session
in every tmux session: what it is working on, whether it is running, waiting for
your approval, or done, and for how long. Press `Option+3` to jump to the third
one, or `Option+0` to jump to whichever has waited longest. Close the terminal or
reboot and everything comes back, with each Claude resumed in its pane. When a
Claude account hits its usage limit, the work goes on: switch to another account in the
same conversation, or let hivemux go on with an API key by itself and come back
when the limit resets. It runs on macOS and Linux (on Linux, `Option` is `Alt`).
