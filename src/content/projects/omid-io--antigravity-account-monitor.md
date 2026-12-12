---
repo: "omid-io/antigravity-account-monitor"
name: "antigravity-account-monitor"
description: "The first native in-app Multi-Account & Live Quota Switcher for Google Antigravity 2.0"
readmeQualityOk: true
url: "https://github.com/omid-io/antigravity-account-monitor"
language: "JavaScript"
languages: ["JavaScript", "CSS"]
languagePcts: [68, 27]
stars: 11
forks: 3
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-11-01T07:05:22Z"
lastCommitAt: "2026-12-12T21:27:42Z"
lastReleaseAt: "2026-12-12T20:47:53Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 75
undervaluedScore: 48
maintainers: ["omid-io"]
openGraphImageUrl: "https://opengraph.githubassets.com/9eda9c503c25a91cc6b1aac4fb32e6aeeeea23ce4fd8b4610690355a49025566/omid-io/antigravity-account-monitor"
---

---

## What it does

**Antigravity Account Monitor** is a Windows-focused in-app quota monitor and account assistant for Google Antigravity Desktop (`2.38+ / 2.40+`).

By default (**Monitor Mode**), it **never reads, copies, or swaps OAuth tokens**. It displays live 5-hour and weekly quotas for your active account from Antigravity's local Language Server, computes standby accounts' reset countdowns **100% offline**, and provides one-click **`+ Add`** / **`⇄ Switch`** buttons that trigger Antigravity's official `AuthLogout` and open Google Sign-In in your browser.

For users who want 1-click in-app switching without opening Chrome, an **optional `Instant Swap` toggle** (off by default) can be enabled in the footer after a clear notice.

A lightweight Node.js sidecar connects to the Antigravity renderer through the ASAR Bootloader / Chrome DevTools Protocol (CDP), queries quota only for the currently active account via Antigravity's local Language Server (`authBootstrap` on `v2.40+`), and stores only non-sensitive profile metadata in Monitor Mode.
