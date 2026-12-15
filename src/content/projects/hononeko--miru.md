---
repo: "hononeko/miru"
name: "miru"
description: "Fast, security-hardened media server monitor, live stream tracker, playback history & library analytics for Plex, Jellyfin, and Silo (Tautulli alternative) — Kotlin/Ktor + SvelteKit PWA"
readmeQualityOk: true
url: "https://github.com/hononeko/miru"
homepage: "https://miru.hononeko.app"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [74]
topics: ["kotlin", "ktor", "media-server", "plex", "self-hosted", "telemetry", "analytics", "docker", "helm", "homelab"]
stars: 13
forks: 1
openIssues: 2
closedIssues: 25
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-18T23:17:21Z"
lastCommitAt: "2026-12-15T23:41:28Z"
lastReleaseAt: "2026-12-01T02:37:39Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 59
maintainers: ["vehkiya", "koneko-bot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a08b4464736dd31f76b499b5862f93242c1547c6b49b9fdf28f5ad0256d7cf0e/hononeko/miru"
---

# Miru (見る)

Fast, security-hardened media server telemetry, live stream monitor, playback history tracker, and library analytics engine for **Plex**, **Jellyfin**, and **Silo**.

Built with **Kotlin 2.4 / JDK 25**, **Ktor 3**, **Arrow-kt**, a native **Rust** artwork transcoder, and dual **SQLite / PostgreSQL** persistence — bundling an installable **SvelteKit 3 + Svelte 5** PWA and **OpenAPI 3.1** API into an **83.9 MiB** shell-less Distroless container.

[Website](https://miru.hononeko.app/) · [Setup Guide](https://miru.hononeko.app/guide/) · [Migrate from Tautulli](https://miru.hononeko.app/migrate/) · [API Reference](https://miru.hononeko.app/api/) · [Releases](https://github.com/hononeko/miru/releases) · [Container Image](https://github.com/hononeko/miru/pkgs/container/miru) · [Helm Chart](https://github.com/hononeko/miru/blob/HEAD/charts/miru/README.md)

## Supported Media Servers

Miru monitors multiple media servers concurrently in a single instance (`MIRU_MAX_MEDIA_SERVERS`, default `10`, up to `50`), uniting streams, history, libraries, and cross-server viewer profiles side by side.
