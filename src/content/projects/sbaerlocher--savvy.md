---
repo: "sbaerlocher/savvy"
name: "savvy"
description: "Digital management of customer cards, vouchers, and gift cards with sharing functionality - Progressive Web App with Go + SvelteKit"
readmeQualityOk: true
url: "https://github.com/sbaerlocher/savvy"
language: "Go"
languages: ["Go", "Svelte"]
languagePcts: [61, 21]
topics: ["barcode", "docker", "echo", "echo-framework", "gift-cards", "go", "golang", "gorm", "helm", "kubernetes"]
stars: 6
forks: 1
openIssues: 1
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-03-04T21:37:15Z"
lastCommitAt: "2026-12-26T20:35:21Z"
lastReleaseAt: "2026-06-21T12:06:36Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 93
undervaluedScore: 65
maintainers: ["renovate[bot]", "sbaerlocher"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1172955470/53304130-3d53-446f-9158-9d3e19c12bf4"
---

# Savvy

> Digital management system for loyalty cards, vouchers, and gift cards with sharing functionality

A modern web-based system for managing loyalty cards, discount vouchers, and prepaid gift cards. Features integrated
barcode scanner, transaction history, and flexible sharing with other users.

## Project Scope

- **Hosting model**: **Self-hosted, open source (MIT)**. There is no hosted SaaS
  or paid tier. The stack (Go binary + PostgreSQL + Helm chart) is built to run
  on your own infrastructure. Run it with Docker Compose or the bundled Helm
  chart — see [Deployment](#deployment).
- **Client model**: **PWA only**. The installable Progressive Web App covers
  iOS/Android/Desktop; there is intentionally no native (Capacitor/Tauri)
  build. Apple Wallet pass integration would require a native shell and is
  deliberately out of scope.

### Core vs. optional features

Every feature ships in the binary; scope is controlled at runtime via
`ENABLE_*` environment variables, not by deleting code. This keeps a small
deployment small without forking.
