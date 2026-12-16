---
repo: "Yiming-YY/FuelRings"
name: "FuelRings"
description: "Native macOS WidgetKit AI quota rings for Antigravity (Claude / Gemini), Claude Code & OpenAI Codex."
readmeQualityOk: true
url: "https://github.com/Yiming-YY/FuelRings"
language: "Swift"
languages: ["Swift"]
languagePcts: [84]
topics: ["ai-quota", "antigravity", "claude-code", "codex", "gemini", "macos", "swiftui", "widgetkit"]
stars: 9
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-12T03:44:35Z"
lastCommitAt: "2026-12-16T02:11:50Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 34
maintainers: ["Yiming-YY", "Hyakuri"]
openGraphImageUrl: "https://opengraph.githubassets.com/da809170daca1ca4f3ebd39585332e2bb1c3ad477815abf80c46bce3428ee4d5/Yiming-YY/FuelRings"
---

# FuelRings

**Native macOS quota rings for Claude, Gemini, and Codex — built in the language of Apple Activity Rings.**

## Showcase

## Features

## Quick Start

Requires **macOS 14+**, **Xcode 16+**, and **Python 3**.

```bash
git clone https://github.com/Yiming-YY/FuelRings.git
cd FuelRings
./scripts/build_app.sh && ./scripts/install_app.sh
```

> **Tip**
>
> **Free Apple ID Signing:** Before building, sign in under **Xcode → Settings → Accounts** and create an **Apple Development** certificate under **Manage Certificates…**. `./scripts/build_app.sh` detects it automatically, and `./scripts/install_app.sh` verifies the bundle signature, registers WidgetKit extensions, and launches FuelRings.
>
> Right-click your desktop → **Edit Widgets** → search **FuelRings** to add **AI Quota** (Medium) or **AI Quota · Single Ring** (Small). If your menu bar is crowded or hidden by the notch, click any desktop widget body or open **FuelRings** from Spotlight (`⌘+Space`) to summon the standalone control window.

To update an existing installation on `main` (keep the same Apple Development certificate and custom `DEST_APP` if used):
