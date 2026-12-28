---
repo: "McKean/aiquokka"
name: "aiquokka"
description: "A Go CLI to check Claude, Codex, Kimi & Grok subscription usage limits — with pace-aware progress bars and JSON/YAML output."
readmeQualityOk: true
url: "https://github.com/McKean/aiquokka"
language: "Go"
languages: ["Go"]
languagePcts: [96]
stars: 12
forks: 6
openIssues: 1
closedIssues: 0
watchers: 2
contributors: 6
recentReleases: 2
createdAt: "2026-07-21T09:29:52Z"
lastCommitAt: "2026-12-28T07:54:44Z"
lastReleaseAt: "2026-12-11T07:30:31Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 72
undervaluedScore: 45
maintainers: ["McKean", "codejunkienick", "DiegoRenner"]
openGraphImageUrl: "https://opengraph.githubassets.com/33d85318aed53fbe3b02057d0017047b64e613721998c90c746eb1269f2a3051/McKean/aiquokka"
---

# aiquokka

One command to see the usage limits of all your AI coding subscriptions —
Claude, Codex, Kimi, Copilot, Grok, DeepSeek, Kiro, Antigravity, Z.ai, and Muse — reading the credentials each official CLI
already stores (or your existing API key). No tokens to paste, no config.

- **All in one place** — run `aiquokka` bare to see every provider at once.
- **Only what you use** — providers you aren't logged into are skipped silently.
- **Pace marker** — each bar shows where even, linear usage would put you right
  now, so you can tell at a glance if you're burning too fast.
- **Auto token refresh** — expired OAuth tokens are refreshed and written back.
- **Scriptable** — `--json` / `--yaml` for machine-readable output, with a
  stable id per window, `--no-refresh` for polling and an exit code of its own
  for "not logged in".
- **Live watch** — `--watch` / `-w` refreshes the view every 60 seconds.
- **Menu bar app** — `aiquokka tray` keeps your limits in the macOS menu bar or
  Linux system tray and alerts you before you hit them.

## Install

One line, with no Go toolchain:

```sh
curl -fsSL https://raw.githubusercontent.com/McKean/aiquokka/main/install.sh | sh
```
