---
repo: "AstroQore/vibe-bar"
name: "vibe-bar"
description: "Native macOS menu-bar dashboard for AI subscription quotas, reset forecasts, local token costs, and provider status — Codex, Claude, Gemini, Grok, and more."
readmeQualityOk: true
url: "https://github.com/AstroQore/vibe-bar"
homepage: "https://vibebar.aqor.io"
language: "Swift"
languages: ["Swift"]
languagePcts: [99]
topics: ["ai-tools", "anthropic", "claude-code", "codex", "local-first", "macos", "menubar", "openai-codex", "quota-tracker", "swift"]
stars: 23
forks: 3
openIssues: 4
closedIssues: 9
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-05-05T17:41:16Z"
lastCommitAt: "2026-12-26T10:28:41Z"
lastReleaseAt: "2026-07-28T06:46:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 49
maintainers: ["AstroQore", "lyd20050725-svg"]
openGraphImageUrl: "https://opengraph.githubassets.com/409a76928a4712017806018c778f42ef591ec94fc43197e70933e054811d45c0/AstroQore/vibe-bar"
discussionCount: 1
---

For Windows and Linux, see [Vibe Bar Desktop](https://github.com/AstroQore/vibe-bar-desktop). Features and releases vary by client.

## Quick start

1. On an Apple silicon Mac running macOS 26 or later, download the [release ZIP](https://github.com/AstroQore/vibe-bar/releases/latest). Unzip it, move **Vibe Bar.app** to Applications and launch it.
2. Click the menu bar icon. Open Settings and connect one provider. Depending on the service, use an existing CLI login, sign in to the web console or provide an API key. See [browser permissions](https://github.com/AstroQore/vibe-bar/blob/HEAD/docs/browser-data-permissions.md) if import fails.
3. Check the reset time on Overview. Run a request in your coding tool, then open **Workbench → Usage Stats** to see which model handled it. A subscription can report quota even when the tool has no local request history.

If Gatekeeper blocks an ad-hoc build, verify the ZIP against its release checksum and confirm the source before approving it in **System Settings → Privacy & Security**.

This guide follows the main branch. Some features may reach stable releases later.
