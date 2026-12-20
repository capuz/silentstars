---
repo: "Brotherhood17/WarpAutoReset"
name: "WarpAutoReset"
description: "One-click WARP auto-rotate for OpenCode free limits - rotates Cloudflare WARP, verifies the IP changed, types continue for you. Windows PowerShell + WPF, signed silent updates."
readmeQualityOk: true
url: "https://github.com/Brotherhood17/WarpAutoReset"
language: "PowerShell"
languages: ["PowerShell"]
languagePcts: [80]
topics: ["auto-reset", "auto-rotate", "cloudflare-warp", "free-deepseek", "mimo", "opencode", "powershell", "windows", "wpf"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 8
createdAt: "2026-12-18T16:09:11Z"
lastCommitAt: "2026-12-20T09:37:44Z"
lastReleaseAt: "2026-12-20T08:04:26Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 80
undervaluedScore: 26
maintainers: ["Brotherhood17"]
openGraphImageUrl: "https://opengraph.githubassets.com/979827636836feb6f942280708b52b05f2d8e40dea1c5ff3bfb03512e409767c/Brotherhood17/WarpAutoReset"
discussionCount: 1
---

# WARP Auto-Rotate

A fresh Cloudflare WARP exit IP whenever OpenCode hits its free usage limit - or on demand from a dark Windows dashboard with one big button. Signed updates install themselves silently in the background; the installer only needs to run once.

## What it does

- **Automatic rotation** - a background watcher tails the OpenCode log. When a free-usage limit is logged it fires the pre-registered elevated `WarpRotate` task, WARP reconnects and the next message leaves from a new exit IP. OpenCode stays open.
- **Auto re-roll on same edge** - WARP's free pool often hands back the same (burned) IP. The watcher detects that, re-rolls automatically up to `max_rotate_attempts` times (default 4, max 8), and only stops when the egress IP actually changes.
- **Auto-continue** - after a successful rotation the watcher brings the OpenCode terminal forward and types your prompt (default `continue`), so the model picks up where it left off without a keystroke.
- **On demand** - press `ROTATE NOW` (or F5) on the dashboard, or type `/rotate` inside OpenCode. Rotations are capped at 6 per hour.
