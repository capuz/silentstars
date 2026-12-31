---
repo: "BarYamin/antigravity-mobile-addon"
name: "antigravity-mobile-addon"
description: "Mobile-first native chat Web UI for Google Antigravity in Home Assistant"
readmeQualityOk: true
url: "https://github.com/BarYamin/antigravity-mobile-addon"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [60, 26]
topics: ["acp", "ai", "antigravity", "home-assistant", "home-assistant-addon", "mobile", "ai-agent", "esphome", "home-assistant-app", "mcp"]
stars: 10
forks: 1
openIssues: 0
closedIssues: 6
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-12T07:48:07Z"
lastCommitAt: "2026-12-30T11:06:01Z"
lastReleaseAt: "2026-12-26T18:38:56Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 59
maintainers: ["BarYamin", "domgrimm"]
openGraphImageUrl: "https://opengraph.githubassets.com/ad7c52826880f1c5c712dcf913293192143ac47219728802082fea9ab275246f/BarYamin/antigravity-mobile-addon"
---

A mobile-first native chat Web UI for <strong>Google Antigravity (<code>agy</code>)</strong> inside Home Assistant Ingress, powered by the <strong>Agent Client Protocol (<code>agy acp</code>)</strong>.

---

## Overview

**Antigravity Mobile** brings Google's autonomous AI coding and smart-home agent directly into the **Home Assistant sidebar** and **iOS / Android Companion App** — without squinting at a tiny mobile terminal.

Instead of wrapping a terminal emulator as the primary interface, it connects directly to `agy acp` over JSON-RPC stdio and streams everything to a fast, zero-dependency Ingress Web UI (with an optional fallback Terminal tab when you want raw shell access).

- **Prebuilt multi-arch images (`amd64` & `aarch64`)**: Published via GitHub Container Registry (GHCR) so installation and updates complete in seconds on x86-64, Raspberry Pi, and Home Assistant Green/Yellow without local Docker builds.
- **Safe defaults & transparent permissions**: Starts in interactive approval mode (`allow_turbo_mode: false`), serves strictly through Home Assistant Ingress with no exposed host ports, and backs up YAML files before edits.

---

## Screenshots

---
