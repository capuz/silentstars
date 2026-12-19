---
repo: "AsterCommunity/AsterYggdrasil"
name: "AsterYggdrasil"
description: "Self-hosted Minecraft skin site and Yggdrasil/authlib-injector authentication server."
readmeQualityOk: true
url: "https://github.com/AsterCommunity/AsterYggdrasil"
homepage: "https://yggdrasil.astercosm.com"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [70, 28]
topics: ["actix-web", "authlib-injector", "minecraft", "minecraft-auth", "minecraft-launcher", "minecraft-skins", "minio", "react", "rust", "s3"]
stars: 13
forks: 12
openIssues: 14
closedIssues: 130
watchers: 0
contributors: 14
recentReleases: 1
createdAt: "2026-06-14T12:25:01Z"
lastCommitAt: "2026-12-19T09:34:00Z"
lastReleaseAt: "2026-11-27T20:47:01Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 98
undervaluedScore: 67
maintainers: ["AptS-1547", "six-feet-under-0122", "astercommunity-automation[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/95cfe2b035648978402313c81e732fb6ad6704aafe9e7506c0280011fe1e6739/AsterCommunity/AsterYggdrasil"
---

A self-hosted Minecraft skin site and Yggdrasil/authlib-injector authentication server in Rust.
  Site accounts, player profiles, launcher login, join/hasJoined verification, skin and cape hosting, and a public texture library — one dual-licensed single-binary service built on AsterForge.

## What is AsterYggdrasil?

AsterYggdrasil is a self-hosted identity and texture service for private Minecraft deployments, built on the [AsterForge](https://github.com/AsterCommunity/AsterForge) runtime. It covers the full skin-site workflow: site accounts with captcha-protected auth flows, Minecraft player profiles, launcher login through the Yggdrasil/authlib-injector protocol, server join verification, skin and cape uploads with PNG re-encoding, hash-based public texture reads, a moderated public texture library, and scoped admin/operator workflows.

It focuses on the Minecraft/Yggdrasil domain. It is not a Minecraft server manager, not a Mojang replacement for arbitrary online-mode clients, and not a plugin ecosystem.

## Where it fits

AsterYggdrasil is a good fit when you:
