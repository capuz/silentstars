---
repo: "L1M80/porta"
name: "porta"
description: "A lightweight remote web interface for Google Antigravity, with mobile PWA support."
readmeQualityOk: true
url: "https://github.com/L1M80/porta"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [81]
topics: ["antigravity", "lsp", "pwa", "typescript", "websocket", "mobile", "self-hosted"]
stars: 225
forks: 57
openIssues: 1
closedIssues: 18
watchers: 1
contributors: 11
recentReleases: 0
createdAt: "2026-03-10T10:07:08Z"
lastCommitAt: "2026-12-28T14:32:07Z"
lastReleaseAt: "2026-06-17T02:20:25Z"
status: "thriving"
tags: []
healthScore: 81
undervaluedScore: 21
maintainers: ["L1M80", "johnjheejin", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/e896fbf22ab4acf3c46b5698536dc73c2a0f5d35d57ea6078369134c4ebb3cfd/L1M80/porta"
---

# Porta

Remote web interface for [Antigravity](https://antigravity.google/) Agent Manager.  
Access your local Antigravity sessions from your phone, tablet, or any remote browser through a lightweight LSP bridge.

Porta is a two-part system: a **proxy** that bridges your local Antigravity Language Server to the network, and a **web UI** (installable PWA) that gives you a mobile-friendly chat interface.

## Quick start

**Prerequisites**: **[Node.js](https://nodejs.org/) ≥ 22**, **[pnpm](https://pnpm.io/) ≥ 10**, and a running
[Antigravity](https://antigravity.google/) instance.

> **Warning:** Porta is a bridge to Antigravity. If Antigravity is not
> running, the proxy will start but cannot connect to any session.

```bash
git clone https://github.com/L1M80/porta.git
cd porta
pnpm install
cp .env.example .env   # edit if needed — see comments inside
pnpm dev               # proxy (:3170) + web (:3070)
```

Open `http://localhost:3070` in your browser.
