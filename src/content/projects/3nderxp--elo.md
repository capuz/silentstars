---
repo: "3nderXP/elo"
name: "elo"
description: "A terminal application for managing Minecraft addons with instances."
readmeQualityOk: true
url: "https://github.com/3nderXP/elo"
homepage: "https://elomc.netlify.app"
language: "Go"
languages: ["Go"]
languagePcts: [81]
topics: ["cli", "cli-app", "cli-tool", "minecraft", "modpack", "modpack-installer", "modpack-manager", "modpack-tool", "bubbletea", "fabricmc"]
stars: 8
forks: 0
openIssues: 20
closedIssues: 68
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-07-05T08:05:07Z"
lastCommitAt: "2026-12-27T12:45:45Z"
lastReleaseAt: "2026-07-21T16:41:19Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "under_pressure"]
healthScore: 86
undervaluedScore: 52
maintainers: ["3nderXP", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a0ffb889f26a015e6e8316d92a8fb29131dff50724a8c4262f8c70bd02a1617b/3nderXP/elo"
discussionCount: 1
---

Play many modpacks without messing up your Minecraft, and without downloading
    another one. Each has its own mods, worlds, and settings: choose one, press
    Play, and Elo opens the launcher you already use.

```bash
elo                               # Open the interactive interface
elo instances play vanilla        # Switch to an instance and open your launcher
elo addons install fabric sodium  # Install a compatible addon
```

## Contents

- [Why use Elo?](#why-use-elo)
- [Requirements](#supported-systems-and-requirements)
- [Installation](#install-elo)
- [The interface](#quick-start-the-interface)
- [Commands](#quick-start-direct-commands)
- [Command reference](#command-reference)
- [Safety model](#safety-model)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing-and-development)

## Why use Elo?

Mods of one modpack fight with the mods of another, and the game may not even open. In Elo, each
modpack has its own instance, with its mods, worlds, and settings, and all of them use the Minecraft
that you already have.
