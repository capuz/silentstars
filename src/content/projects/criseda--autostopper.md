---
repo: "Criseda/AutoStopper"
name: "AutoStopper"
description: "A Velocity proxy plugin that automatically stops and starts Minecraft server containers based on player activity"
readmeQualityOk: true
url: "https://github.com/Criseda/AutoStopper"
homepage: "https://modrinth.com/plugin/autostopper"
language: "Java"
languages: ["Java"]
languagePcts: [89]
topics: ["automation", "docker", "minecraft", "velocity", "velocity-plugin", "velocitypowered"]
stars: 5
forks: 0
openIssues: 5
closedIssues: 73
watchers: 1
contributors: 1
recentReleases: 3
createdAt: "2025-04-07T18:54:13Z"
lastCommitAt: "2026-12-22T20:11:42Z"
lastReleaseAt: "2026-10-21T23:50:19Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 96
undervaluedScore: 90
maintainers: ["Criseda", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/87878870c8373b318bca9f8ae2a5f7248de49f7ec0fd87d15347b8904ec36d99/Criseda/AutoStopper"
fundingLinks: ["GITHUB:https://github.com/Criseda", "BUY_ME_A_COFFEE:https://buymeacoffee.com/criseda"]
---

Automatic, readiness-aware Docker lifecycle management for Velocity networks.

AutoStopper lets a Velocity network stop mapped Docker-based Minecraft servers when they are empty
and wake them automatically when players return. Startup waits for real Minecraft or Docker-health
readiness, simultaneous players share one lifecycle operation, and all Docker work stays off
Velocity's event and command workers.

> **Important**
>
> These instructions describe **AutoStopper 3.0.1**. Install only from the project's Modrinth or
> GitHub release pages; the examples install the pinned release from Modrinth, and a manually
> downloaded JAR should be checked against its published SHA-256 checksum.
