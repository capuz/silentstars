---
repo: "CERALIVE/CeraUI"
name: "CeraUI"
description: "On-device control plane for CeraLive — Svelte 5 PWA + Bun/oRPC backend driving ceracoder and srtla via native TypeScript bindings"
readmeQualityOk: true
url: "https://github.com/CERALIVE/CeraUI"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [91]
stars: 15
forks: 3
openIssues: 17
closedIssues: 54
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2024-10-31T10:24:35Z"
lastCommitAt: "2026-12-28T12:14:23Z"
lastReleaseAt: "2026-08-21T06:33:28Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "funded"]
healthScore: 95
undervaluedScore: 67
maintainers: ["andrescera", "pjeweb", "saftman"]
openGraphImageUrl: "https://opengraph.githubassets.com/5b8b0b900c30c5888435849c1f3013b4ec314922dfba4376a97b288aadd92473/CERALIVE/CeraUI"
fundingLinks: ["KO_FI:https://ko-fi.com/andrescera", "CUSTOM:https://www.paypal.com/donate/?business=7KKQS9KBSAMNE&no_recurring=0&item_name=CERALIVE+Development+Support&currency_code=USD"]
---

# CeraUI

Web-based control interface for live video streaming with cellular bonding. Built with Svelte 5 (frontend) and Bun (backend).

Use **Live** to choose a source and stream, **Network** to manage links, and **Settings** for logs, updates and device controls. For help, [join the community](#support-the-project).

## Quick Start

Use Bun **1.5.0**, matching `.bun-version`, `packageManager`, `mise.toml` and CI.

Use a disposable checkout on a trusted development network, never a device. Work from the checkout root with Git and Node 26. Installation sets Git hooks. Keep the root `.env` absent and use the tracked `.env.development`. Leave `VITE_DEVICE_HOST` unset: Vite defaults to localhost. The device proxy override binds Vite to `0.0.0.0`. Do not assume the backend is local-only.
